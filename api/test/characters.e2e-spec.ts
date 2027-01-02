import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { AppModule } from '../src/app.module.js';
import { configureApp } from '../src/configure-app.js';
import { PrismaService } from '../src/prisma/prisma.service.js';

// Every maximum is different, so a counter checked against the wrong one fails.
const stats = {
  roleRank: 4,
  hp: 45,
  maxHp: 45,
  humanity: 50,
  maxHumanity: 50,
  bodyArmor: 11,
  maxBodyArmor: 11,
  headArmor: 7,
  maxHeadArmor: 7,
  luck: 6,
  maxLuck: 6,
};

const MISSING_ID = 999999;

describe('Characters', () => {
  let app: INestApplication<App>;
  let prisma: PrismaService;
  let mateId: number;
  let iskraId: number;

  const get = (path: string) =>
    request(app.getHttpServer()).get(`/api/characters${path}`);

  const post = (path: string, body: object) =>
    request(app.getHttpServer()).post(`/api/characters${path}`).send(body);

  const setMate = (data: Partial<typeof stats>) =>
    prisma.character.update({ where: { id: mateId }, data });

  const findCharacter = (id: number) =>
    prisma.character.findUniqueOrThrow({ where: { id } });

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    configureApp(app);
    await app.init();
    prisma = app.get(PrismaService);
  });

  beforeEach(async () => {
    await prisma.character.deleteMany();
    const mate = await prisma.character.create({
      data: { ...stats, name: 'Mate', role: 'Solo' },
    });
    const iskra = await prisma.character.create({
      data: { ...stats, name: 'Iskra', role: 'Technik' },
    });
    mateId = mate.id;
    iskraId = iskra.id;
  });

  afterAll(async () => {
    await app.close();
  });

  describe('GET /characters', () => {
    it('returns only the id, name and role of each character', async () => {
      const { body } = await get('').expect(200);

      expect(body).toEqual([
        { id: mateId, name: 'Mate', role: 'Solo' },
        { id: iskraId, name: 'Iskra', role: 'Technik' },
      ]);
    });
  });

  describe('GET /characters/:id', () => {
    it('returns the details with the wound state', async () => {
      await setMate({ hp: 18 });

      const { body } = await get(`/${mateId}`).expect(200);

      expect(body).toEqual({
        ...stats,
        id: mateId,
        name: 'Mate',
        role: 'Solo',
        money: 0,
        hp: 18,
        woundState: 'serious',
        actionPenalty: -2,
      });
    });

    it('returns 404 when the character does not exist', async () => {
      await get(`/${MISSING_ID}`).expect(404);
    });

    test.for([
      { id: 'abc', reason: 'not a number' },
      { id: '99999999999', reason: 'too big for the Int column' },
    ])('returns 400 when the id is $reason', async ({ id }) => {
      const { body } = await get(`/${id}`).expect(400);

      expect(body.message).toEqual([expect.stringContaining('id:')]);
    });
  });

  describe('POST /characters/:id/damage and /heal', () => {
    // All wound thresholds are covered by the unit tests in hp.spec.ts.
    test.for([
      { action: 'damage', hp: 31, amount: 13, newHp: 18, wound: 'serious' },
      { action: 'damage', hp: 10, amount: 50, newHp: 0, wound: 'mortal' },
      { action: 'heal', hp: 0, amount: 1, newHp: 1, wound: 'serious' },
      { action: 'heal', hp: 40, amount: 99, newHp: 45, wound: 'none' },
    ])(
      '$action $amount changes HP from $hp to $newHp ($wound)',
      async ({ action, hp, amount, newHp, wound }) => {
        await setMate({ hp });

        const changed = await post(`/${mateId}/${action}`, { amount });
        const saved = await get(`/${mateId}`);

        expect(changed.status).toBe(200);
        expect(changed.body).toMatchObject({ hp: newHp, woundState: wound });
        expect(saved.body).toEqual(changed.body);
      },
    );

    describe.each(['damage', 'heal'])('%s', (action) => {
      test.for([
        { amount: 0 },
        { amount: -3 },
        { amount: 1.5 },
        { amount: '5' },
        {},
      ])('returns 400 and keeps HP for body %j', async (invalidBody) => {
        await setMate({ hp: 20 });

        const { body } = await post(`/${mateId}/${action}`, invalidBody).expect(
          400,
        );

        expect(body.message).toEqual([expect.stringContaining('amount:')]);
        expect(await findCharacter(mateId)).toMatchObject({ hp: 20 });
      });

      it('returns 404 when the character does not exist', async () => {
        await post(`/${MISSING_ID}/${action}`, { amount: 5 }).expect(404);
      });

      it('does not change other characters', async () => {
        await prisma.character.updateMany({ data: { hp: 20 } });

        await post(`/${mateId}/${action}`, { amount: 5 }).expect(200);

        expect(await findCharacter(iskraId)).toMatchObject({ hp: 20 });
      });
    });

    it('applies every hit when several arrive at once', async () => {
      await Promise.all(
        Array.from({ length: 8 }, () =>
          post(`/${mateId}/damage`, { amount: 1 }).expect(200),
        ),
      );

      expect(await findCharacter(mateId)).toMatchObject({ hp: 37 });
    });

    it('applies both changes when damage and heal arrive at once', async () => {
      await setMate({ hp: 20 });

      await Promise.all([
        post(`/${mateId}/damage`, { amount: 5 }).expect(200),
        post(`/${mateId}/heal`, { amount: 3 }).expect(200),
      ]);

      expect(await findCharacter(mateId)).toMatchObject({ hp: 18 });
    });
  });

  describe('POST /characters/:id/counters/:counter', () => {
    const changeCounter = (counter: string, delta: number, id = mateId) =>
      post(`/${id}/counters/${counter}`, { delta });

    describe.each(['headArmor', 'bodyArmor', 'luck'] as const)(
      '%s',
      (counter) => {
        const max = stats[counter];

        test.for([
          { delta: -1, from: 1, limit: 0 },
          { delta: 1, from: max - 1, limit: max },
        ])(
          'changes from $from to $limit, then returns 409',
          async ({ delta, from, limit }) => {
            const before = await setMate({ [counter]: from });

            const { body } = await changeCounter(counter, delta).expect(200);
            expect(body).toMatchObject({ [counter]: limit });

            await changeCounter(counter, delta).expect(409);
            expect(await findCharacter(mateId)).toEqual({
              ...before,
              [counter]: limit,
            });
          },
        );
      },
    );

    it('lets humanity drop below 0, but not above the maximum', async () => {
      await setMate({ humanity: 0 });
      const { body } = await changeCounter('humanity', -1).expect(200);
      expect(body).toMatchObject({ humanity: -1 });

      await setMate({ humanity: stats.humanity });
      await changeCounter('humanity', 1).expect(409);
    });

    test.for([
      { counter: 'money', delta: 1, invalid: 'counter' },
      { counter: 'luck', delta: 5, invalid: 'delta' },
      { counter: 'luck', delta: 0, invalid: 'delta' },
    ])(
      'returns 400 for $counter with delta $delta',
      async ({ counter, delta, invalid }) => {
        const { body } = await changeCounter(counter, delta).expect(400);

        expect(body.message).toEqual([expect.stringContaining(`${invalid}:`)]);
      },
    );

    it('returns 404 when the character does not exist', async () => {
      await changeCounter('luck', -1, MISSING_ID).expect(404);
    });

    it('does not change other characters', async () => {
      await changeCounter('luck', -1).expect(200);

      expect(await findCharacter(iskraId)).toMatchObject({ luck: 6 });
    });

    it('accepts only one of two simultaneous decrements at 1', async () => {
      await setMate({ luck: 1 });

      const responses = await Promise.all([
        changeCounter('luck', -1),
        changeCounter('luck', -1),
      ]);

      const statuses = responses.map(({ status }) => status);
      expect(statuses).toEqual(expect.arrayContaining([200, 409]));
      expect(await findCharacter(mateId)).toMatchObject({ luck: 0 });
    });
  });
});
