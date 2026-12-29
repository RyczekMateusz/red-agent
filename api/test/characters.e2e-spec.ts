import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { AppModule } from '../src/app.module.js';
import { configureApp } from '../src/configure-app.js';
import { PrismaService } from '../src/prisma/prisma.service.js';

const stats = {
  roleRank: 4,
  hp: 45,
  maxHp: 45,
  humanity: 50,
  maxHumanity: 50,
  bodyArmor: 11,
  maxBodyArmor: 11,
  headArmor: 11,
  maxHeadArmor: 11,
  luck: 6,
  maxLuck: 6,
};

describe('Postacie', () => {
  let app: INestApplication<App>;
  let prisma: PrismaService;
  let characterId: number;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    configureApp(app);
    await app.init();
  });

  beforeEach(async () => {
    prisma = app.get(PrismaService);
    await prisma.character.deleteMany();
    const character = await prisma.character.create({
      data: { ...stats, name: 'Mate', role: 'Solo' },
    });
    characterId = character.id;
    const character2 = await prisma.character.create({
      data: { ...stats, name: 'Iskra', role: 'Technik' },
    });
    const characterId2 = character2.id;
  });

  afterAll(async () => {
    await app.close();
  });

  it('zwraca listę postaci', async () => {
    const response = await request(app.getHttpServer())
      .get('/api/characters')
      .expect(200);

    expect(response.body).toHaveLength(2);
  });

  it('zwraca szczegóły postaci', async () => {
    const response = await request(app.getHttpServer())
      .get(`/api/characters/${characterId}`)
      .expect(200);

    expect(response.body).toMatchObject({ id: characterId, name: 'Mate' });
  });

  it('zwraca 404, gdy nie ma takiej postaci', async () => {
    await request(app.getHttpServer())
      .get('/api/characters/999999')
      .expect(404);
  });

  it('zwraca 400 z nazwą pola, gdy id nie jest liczbą', async () => {
    const response = await request(app.getHttpServer())
      .get('/api/characters/abc')
      .expect(400);

    expect(response.body).toMatchObject({
      message: [expect.stringContaining('id:')],
    });
  });

  it('zwraca 400, gdy id nie mieści się w kolumnie Int', async () => {
    await request(app.getHttpServer())
      .get('/api/characters/99999999999')
      .expect(400);
  });

  describe('damage endpoint', () => {
    test.for([
      {
        hp: 45,
        amount: 1,
        expectedHp: 44,
        woundState: 'light',
        actionPenalty: 0,
      },
      {
        hp: 31,
        amount: 13,
        expectedHp: 18,
        woundState: 'serious',
        actionPenalty: -2,
      },
      {
        hp: 10,
        amount: 10,
        expectedHp: 0,
        woundState: 'mortal',
        actionPenalty: -4,
      },
      {
        hp: 10,
        amount: 50,
        expectedHp: 0,
        woundState: 'mortal',
        actionPenalty: -4,
      },
    ])(
      '$hp HP - $amount damage = $expectedHp HP, $woundState',
      async ({ hp, amount, expectedHp, ...expected }) => {
        await prisma.character.update({
          where: { id: characterId },
          data: { hp },
        });

        const damageResponse = await request(app.getHttpServer())
          .post(`/api/characters/${characterId}/damage`)
          .send({ amount })
          .expect(200);

        expect(damageResponse.body).toMatchObject({
          id: characterId,
          hp: expectedHp,
          ...expected,
        });

        // A separate GET proves that the new HP was saved in the database.
        const getResponse = await request(app.getHttpServer())
          .get(`/api/characters/${characterId}`)
          .expect(200);

        expect(getResponse.body).toEqual(damageResponse.body);
      },
    );
  });

  describe('heal endpoint', () => {
    test.for([
      {
        hp: 0,
        amount: 1,
        expectedHp: 1,
        woundState: 'serious',
        actionPenalty: -2,
      },
      {
        hp: 18,
        amount: 13,
        expectedHp: 31,
        woundState: 'light',
        actionPenalty: 0,
      },
      {
        hp: 40,
        amount: 5,
        expectedHp: 45,
        woundState: 'none',
        actionPenalty: 0,
      },
      {
        hp: 40,
        amount: 99,
        expectedHp: 45,
        woundState: 'none',
        actionPenalty: 0,
      },
    ])(
      '$hp HP + $amount heal = $expectedHp HP, $woundState',
      async ({ hp, amount, expectedHp, ...expected }) => {
        await prisma.character.update({
          where: { id: characterId },
          data: { hp },
        });

        const healResponse = await request(app.getHttpServer())
          .post(`/api/characters/${characterId}/heal`)
          .send({ amount })
          .expect(200);

        expect(healResponse.body).toMatchObject({
          id: characterId,
          hp: expectedHp,
          ...expected,
        });

        const getResponse = await request(app.getHttpServer())
          .get(`/api/characters/${characterId}`)
          .expect(200);

        expect(getResponse.body).toEqual(healResponse.body);
      },
    );
  });

  describe.each(['damage', 'heal'])('%s endpoint errors', (action) => {
    test.for([
      { amount: 0 },
      { amount: -3 },
      { amount: 1.5 },
      { amount: '5' },
      {},
    ])('returns 400 and keeps HP for body %j', async (body) => {
      await prisma.character.update({
        where: { id: characterId },
        data: { hp: 20 },
      });

      const response = await request(app.getHttpServer())
        .post(`/api/characters/${characterId}/${action}`)
        .send(body)
        .expect(400);

      expect(response.body).toMatchObject({
        message: [expect.stringContaining('amount:')],
      });

      const character = await prisma.character.findUniqueOrThrow({
        where: { id: characterId },
      });
      expect(character.hp).toBe(20);
    });

    it('returns 404 when the character does not exist', async () => {
      await request(app.getHttpServer())
        .post(`/api/characters/999999/${action}`)
        .send({ amount: 5 })
        .expect(404);
    });

    it('changes only the selected character', async () => {
      await prisma.character.updateMany({ data: { hp: 20 } });

      await request(app.getHttpServer())
        .post(`/api/characters/${characterId}/${action}`)
        .send({ amount: 5 })
        .expect(200);

      const other = await prisma.character.findUniqueOrThrow({
        where: { name: 'Iskra' },
      });
      expect(other.hp).toBe(20);
    });
  });
});
