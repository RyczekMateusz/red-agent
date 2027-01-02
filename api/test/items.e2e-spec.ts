import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { AppModule } from '../src/app.module.js';
import { configureApp } from '../src/configure-app.js';
import type { Prisma } from '../src/generated/prisma/client.js';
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

  const giveItem = (
    characterId: number,
    item: Omit<Prisma.ItemCreateInput, 'name' | 'price'>,
    quantity = 1,
  ) =>
    prisma.ownedItem.create({
      data: {
        quantity,
        character: { connect: { id: characterId } },
        item: { create: { name: 'Test item', price: 10, ...item } },
      },
    });

  const findOwnedItem = (id: number) =>
    prisma.ownedItem.findUniqueOrThrow({ where: { id } });

  // Run before sending simultaneous requests. With only one open database
  // connection they would wait for each other and hide a race condition.
  const openConnections = () =>
    Promise.all(Array.from({ length: 5 }, () => getItems(mateId)));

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

    const findAmmo = async (id: number) => (await findOwnedItem(id)).ammo;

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
        await openConnections();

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

  describe('PATCH /characters/:id/items/:ownedItemId', () => {
    const patch = (ownedItemId: number, body: object) =>
      request(app.getHttpServer())
        .patch(`/api/characters/${mateId}/items/${ownedItemId}`)
        .send(body);

    test.for<{ label: string; item: Parameters<typeof giveItem>[1] }>([
      { label: 'a weapon', item: { kind: 'WEAPON' } },
      { label: 'armor', item: { kind: 'ARMOR' } },
      {
        label: 'fashionware without humanity loss',
        item: {
          kind: 'CYBERWARE',
          slot: 'FASHION',
          installSite: 'MALL',
          humanityLoss: '0',
        },
      },
      {
        label: 'a chip without humanity loss',
        item: { kind: 'CYBERWARE', slot: 'NEURAL', humanityLoss: '0' },
      },
    ])('lets the player equip $label', async ({ item }) => {
      const { id } = await giveItem(mateId, item);

      const changed = await patch(id, { equipped: true }).expect(200);
      const saved = await getItem(mateId, id).expect(200);

      expect(changed.body).toMatchObject({ id, equipped: true });
      expect(saved.body).toEqual(changed.body);
    });

    test.for<{ label: string; item: Parameters<typeof giveItem>[1] }>([
      {
        label: 'an implant installed by the GM',
        item: {
          kind: 'CYBERWARE',
          slot: 'ARM',
          installSite: 'CLINIC',
          humanityLoss: '0',
        },
      },
      {
        label: 'a chip with humanity loss',
        item: { kind: 'CYBERWARE', slot: 'NEURAL', humanityLoss: '2k6' },
      },
      { label: 'ammo', item: { kind: 'AMMO' } },
      { label: 'gear', item: { kind: 'GEAR' } },
    ])('returns 409 and changes nothing for $label', async ({ item }) => {
      const before = await giveItem(mateId, item);

      await patch(before.id, { equipped: true, note: 'New' }).expect(409);

      expect(await findOwnedItem(before.id)).toEqual(before);
    });

    it('changes only the note when only the note is sent', async () => {
      const { body } = await patch(matePistolId, { note: 'Scope' }).expect(200);

      expect(body).toEqual({ ...matePistol(), note: 'Scope' });
    });

    it('changes only equipped when only equipped is sent', async () => {
      const { body } = await patch(matePistolId, { equipped: false }).expect(
        200,
      );

      expect(body).toEqual({ ...matePistol(), equipped: false });
    });

    it('accepts a note for an item that the player cannot equip', async () => {
      const { id } = await giveItem(mateId, { kind: 'GEAR' });

      const { body } = await patch(id, { note: 'Borrowed' }).expect(200);

      expect(body).toMatchObject({ note: 'Borrowed' });
    });

    test.for([
      { note: null, saved: null },
      { note: '', saved: null },
      { note: '   ', saved: null },
      { note: '  Scope ', saved: 'Scope' },
    ])('saves note $note as $saved', async ({ note, saved }) => {
      await patch(matePistolId, { note }).expect(200);

      expect(await findOwnedItem(matePistolId)).toMatchObject({ note: saved });
    });

    test.for([
      { field: 'note', value: 'a'.repeat(201), reason: 'is too long' },
      { field: 'equipped', value: 'yes', reason: 'is not a boolean' },
    ])('returns 400 when $field $reason', async ({ field, value }) => {
      const { body } = await patch(matePistolId, { [field]: value }).expect(
        400,
      );

      expect(body.message).toEqual([expect.stringContaining(`${field}:`)]);
    });

    it('returns 404 and changes nothing for an item of another character', async () => {
      const before = await findOwnedItem(iskraKnifeId);

      await patch(iskraKnifeId, { equipped: true, note: 'Mine' }).expect(404);

      expect(await findOwnedItem(iskraKnifeId)).toEqual(before);
    });
  });

  describe('POST /characters/:id/items/:ownedItemId/quantity', () => {
    const changeQuantity = (ownedItemId: number, delta?: number) =>
      request(app.getHttpServer())
        .post(`/api/characters/${mateId}/items/${ownedItemId}/quantity`)
        .send({ delta });

    test.for([
      { kind: 'AMMO', delta: -1, left: 2 },
      { kind: 'GEAR', delta: 1, left: 4 },
    ] as const)(
      'changes $kind quantity from 3 to $left',
      async ({ kind, delta, left }) => {
        const { id } = await giveItem(mateId, { kind }, 3);

        const changed = await changeQuantity(id, delta).expect(200);
        const saved = await getItem(mateId, id).expect(200);

        expect(changed.body).toMatchObject({ id, quantity: left });
        expect(saved.body).toEqual(changed.body);
      },
    );

    it('hides a used up item from the list, but keeps its row', async () => {
      const { id } = await giveItem(mateId, { kind: 'AMMO' });

      await changeQuantity(id, -1).expect(200);

      const { body } = await getItems(mateId).expect(200);
      expect(body).toEqual([
        expect.objectContaining({ id: matePistolId }),
        expect.objectContaining({ id: mateKnifeId }),
      ]);
      expect(await findOwnedItem(id)).toMatchObject({ quantity: 0 });
    });

    it('returns 409 and keeps 0 when nothing is left', async () => {
      const { id } = await giveItem(mateId, { kind: 'AMMO' }, 0);

      await changeQuantity(id, -1).expect(409);

      expect(await findOwnedItem(id)).toMatchObject({ quantity: 0 });
    });

    test.for(['WEAPON', 'ARMOR', 'CYBERWARE'] as const)(
      'returns 409 and keeps quantity for %s',
      async (kind) => {
        const { id } = await giveItem(mateId, { kind });

        await changeQuantity(id, 1).expect(409);

        expect(await findOwnedItem(id)).toMatchObject({ quantity: 1 });
      },
    );

    test.for([0, 5, undefined])(
      'returns 400 when delta is %s',
      async (delta) => {
        const { id } = await giveItem(mateId, { kind: 'AMMO' }, 3);

        const { body } = await changeQuantity(id, delta).expect(400);

        expect(body.message).toEqual([expect.stringContaining('delta:')]);
      },
    );

    it('does not change another stack of the same item', async () => {
      const { id, itemId } = await giveItem(mateId, { kind: 'AMMO' }, 3);
      const other = await prisma.ownedItem.create({
        data: { characterId: mateId, itemId, quantity: 3 },
      });

      await changeQuantity(id, -1).expect(200);

      expect(await findOwnedItem(other.id)).toMatchObject({ quantity: 3 });
    });

    it('returns 404 and keeps quantity for an item of another character', async () => {
      const { id } = await giveItem(iskraId, { kind: 'AMMO' }, 3);

      await changeQuantity(id, -1).expect(404);

      expect(await findOwnedItem(id)).toMatchObject({ quantity: 3 });
    });

    it('accepts only one of two simultaneous uses of the last one', async () => {
      const { id } = await giveItem(mateId, { kind: 'AMMO' });
      await openConnections();

      const responses = await Promise.all([
        changeQuantity(id, -1),
        changeQuantity(id, -1),
      ]);

      const statuses = responses.map(({ status }) => status);
      expect(statuses).toEqual(expect.arrayContaining([200, 409]));
      expect(await findOwnedItem(id)).toMatchObject({ quantity: 0 });
    });
  });
});
