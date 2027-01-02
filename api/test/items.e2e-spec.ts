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
  headArmor: 7,
  maxHeadArmor: 7,
  luck: 6,
  maxLuck: 6,
};

const MISSING_ID = 999999;

describe('Items', () => {
  let app: INestApplication<App>;
  let prisma: PrismaService;
  let mateId: number;
  let iskraId: number;
  let emptyHandedId: number;
  let pistolId: number;
  let matePistolId: number;
  let mateKnifeId: number;
  let iskraKnifeId: number;

  const getItems = (characterId: number) =>
    request(app.getHttpServer()).get(`/api/characters/${characterId}/items`);

  const getItem = (characterId: number, ownedItemId: number | string) =>
    request(app.getHttpServer()).get(
      `/api/characters/${characterId}/items/${ownedItemId}`,
    );

  const createCharacter = (name: string) =>
    prisma.character.create({ data: { ...stats, name, role: 'Solo' } });

  // The full response. It has no imagePath, characterId or itemId, so toEqual
  // fails when the API starts to send any of them.
  const matePistol = () => ({
    id: matePistolId,
    ammo: 5,
    quantity: 1,
    equipped: true,
    note: 'From Iskra',
    item: {
      id: pistolId,
      name: 'Test pistol',
      kind: 'WEAPON',
      price: 100,
      effect: null,
      description: null,
      source: null,
      damage: '3d6',
      rateOfFire: 2,
      magazineSize: 8,
      hands: 1,
      concealable: true,
      melee: false,
      quality: 'STANDARD',
      skill: null,
      headArmor: null,
      bodyArmor: null,
      armorPenalty: null,
      slot: null,
      installSite: null,
      humanityLoss: null,
    },
  });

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
    await prisma.ownedItem.deleteMany();
    await prisma.item.deleteMany();
    await prisma.character.deleteMany();

    mateId = (await createCharacter('Mate')).id;
    iskraId = (await createCharacter('Iskra')).id;
    emptyHandedId = (await createCharacter('Nova')).id;

    const pistol = await prisma.item.create({
      data: {
        name: 'Test pistol',
        kind: 'WEAPON',
        price: 100,
        imagePath: 'pistol.png',
        damage: '3d6',
        rateOfFire: 2,
        magazineSize: 8,
        hands: 1,
        concealable: true,
        melee: false,
        quality: 'STANDARD',
      },
    });
    const knife = await prisma.item.create({
      data: { name: 'Test knife', kind: 'WEAPON', price: 50 },
    });
    pistolId = pistol.id;

    const matePistolRow = await prisma.ownedItem.create({
      data: {
        characterId: mateId,
        itemId: pistol.id,
        ammo: 5,
        equipped: true,
        note: 'From Iskra',
      },
    });
    const mateKnife = await prisma.ownedItem.create({
      data: { characterId: mateId, itemId: knife.id },
    });
    const iskraKnife = await prisma.ownedItem.create({
      data: { characterId: iskraId, itemId: knife.id },
    });
    matePistolId = matePistolRow.id;
    mateKnifeId = mateKnife.id;
    iskraKnifeId = iskraKnife.id;
  });

  afterAll(async () => {
    await app.close();
  });

  describe('GET /characters/:id/items', () => {
    it('returns only the items of the selected character', async () => {
      const { body } = await getItems(mateId).expect(200);

      expect(body).toEqual([
        matePistol(),
        expect.objectContaining({ id: mateKnifeId }),
      ]);
    });

    it('skips items with quantity 0', async () => {
      await prisma.ownedItem.update({
        where: { id: matePistolId },
        data: { quantity: 0 },
      });

      const { body } = await getItems(mateId).expect(200);

      expect(body).toEqual([expect.objectContaining({ id: mateKnifeId })]);
    });

    it('returns an empty array for a character without items', async () => {
      const { body } = await getItems(emptyHandedId).expect(200);

      expect(body).toEqual([]);
    });

    it('returns 404 when the character does not exist', async () => {
      await getItems(MISSING_ID).expect(404);
    });
  });

  describe('GET /characters/:id/items/:ownedItemId', () => {
    it('returns an item that belongs to the character', async () => {
      const { body } = await getItem(mateId, matePistolId).expect(200);

      expect(body).toEqual(matePistol());
    });

    it('returns 404 for an item of another character', async () => {
      await getItem(mateId, iskraKnifeId).expect(404);
    });

    it('returns 404 when the item does not exist', async () => {
      await getItem(mateId, MISSING_ID).expect(404);
    });

    it('returns 400 when the item id is not a number', async () => {
      const { body } = await getItem(mateId, 'abc').expect(400);

      expect(body.message).toEqual([expect.stringContaining('ownedItemId:')]);
    });
  });

  describe('ammo', () => {
    const MAGAZINE = 25;
    let rifleId: number;
    let spareRifleId: number;
    let iskraRifleId: number;

    const post = (ownedItemId: number, action: string, body?: object) =>
      request(app.getHttpServer())
        .post(`/api/characters/${mateId}/items/${ownedItemId}/${action}`)
        .send(body);

    const changeAmmo = (ownedItemId: number, delta: number) =>
      post(ownedItemId, 'ammo', { delta });

    const reload = (ownedItemId: number) => post(ownedItemId, 'reload');

    const setAmmo = (ammo: number) =>
      prisma.ownedItem.update({ where: { id: rifleId }, data: { ammo } });

    const findAmmo = async (id: number) =>
      (await prisma.ownedItem.findUniqueOrThrow({ where: { id } })).ammo;

    beforeEach(async () => {
      const { id: itemId } = await prisma.item.create({
        data: {
          name: 'Test rifle',
          kind: 'WEAPON',
          price: 500,
          magazineSize: MAGAZINE,
        },
      });
      const giveRifle = (characterId: number) =>
        prisma.ownedItem.create({ data: { characterId, itemId, ammo: 6 } });

      rifleId = (await giveRifle(mateId)).id;
      spareRifleId = (await giveRifle(mateId)).id;
      iskraRifleId = (await giveRifle(iskraId)).id;
    });

    describe('POST /characters/:id/items/:ownedItemId/ammo', () => {
      test.for([
        { ammo: 6, delta: -1, left: 5 },
        { ammo: 25, delta: -10, left: 15 },
        { ammo: 10, delta: -10, left: 0 },
        { ammo: 24, delta: 1, left: 25 },
      ])(
        'changes ammo from $ammo to $left for delta $delta',
        async ({ ammo, delta, left }) => {
          await setAmmo(ammo);

          const changed = await changeAmmo(rifleId, delta).expect(200);
          const saved = await getItem(mateId, rifleId).expect(200);

          expect(changed.body).toMatchObject({ id: rifleId, ammo: left });
          expect(saved.body).toEqual(changed.body);
        },
      );

      test.for([
        { ammo: 0, delta: -1, reason: 'the magazine is empty' },
        { ammo: 9, delta: -10, reason: 'a burst needs more ammo' },
        { ammo: MAGAZINE, delta: 1, reason: 'the magazine is full' },
      ])(
        'returns 409 and keeps $ammo rounds when $reason',
        async ({ ammo, delta }) => {
          await setAmmo(ammo);

          await changeAmmo(rifleId, delta).expect(409);

          expect(await findAmmo(rifleId)).toBe(ammo);
        },
      );

      test.for([{ delta: 0 }, { delta: -5 }, { delta: '-1' }, {}])(
        'returns 400 and keeps ammo for body %j',
        async (invalidBody) => {
          const { body } = await post(rifleId, 'ammo', invalidBody).expect(400);

          expect(body.message).toEqual([expect.stringContaining('delta:')]);
          expect(await findAmmo(rifleId)).toBe(6);
        },
      );

      it('accepts only one of two simultaneous shots with one round', async () => {
        await setAmmo(1);
        // Opens several database connections. With only one, the shots would
        // wait for each other and the test would pass even with the race.
        await Promise.all(Array.from({ length: 5 }, () => getItems(mateId)));

        const responses = await Promise.all([
          changeAmmo(rifleId, -1),
          changeAmmo(rifleId, -1),
        ]);

        const statuses = responses.map(({ status }) => status);
        expect(statuses).toEqual(expect.arrayContaining([200, 409]));
        expect(await findAmmo(rifleId)).toBe(0);
      });
    });

    describe('POST /characters/:id/items/:ownedItemId/reload', () => {
      test.for([0, 6, MAGAZINE])(
        'fills the magazine from %i rounds',
        async (ammo) => {
          await setAmmo(ammo);

          const reloaded = await reload(rifleId).expect(200);
          const saved = await getItem(mateId, rifleId).expect(200);

          expect(reloaded.body).toMatchObject({ id: rifleId, ammo: MAGAZINE });
          expect(saved.body).toEqual(reloaded.body);
        },
      );
    });

    describe.each([
      { action: 'ammo', send: (id: number) => changeAmmo(id, -1) },
      { action: 'reload', send: reload },
    ])('$action', ({ send }) => {
      it('does not change another copy of the same weapon', async () => {
        await send(rifleId).expect(200);

        expect(await findAmmo(spareRifleId)).toBe(6);
      });

      it('returns 404 and keeps ammo for a weapon of another character', async () => {
        await send(iskraRifleId).expect(404);

        expect(await findAmmo(iskraRifleId)).toBe(6);
      });

      it('returns 409 for an item without a magazine', async () => {
        await send(mateKnifeId).expect(409);

        expect(await findAmmo(mateKnifeId)).toBeNull();
      });
    });
  });
});
