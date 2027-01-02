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
});
