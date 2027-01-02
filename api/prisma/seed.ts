import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import {
  CyberwareSlot,
  InstallSite,
  ItemKind,
  ItemQuality,
  PrismaClient,
} from '../src/generated/prisma/client.js';

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

const characters = [
  {
    name: 'Iskra',
    role: 'Solo',
    roleRank: 4,
    hp: 31,
    maxHp: 45,
    money: 640,
    headArmor: 11,
    maxHeadArmor: 11,
    bodyArmor: 7,
    maxBodyArmor: 11,
    luck: 5,
    maxLuck: 6,
    humanity: 40,
    maxHumanity: 50,
  },
  {
    name: 'Paweł',
    role: 'Solo',
    roleRank: 4,
    hp: 45,
    maxHp: 45,
    money: 640,
    headArmor: 11,
    maxHeadArmor: 11,
    bodyArmor: 11,
    maxBodyArmor: 11,
    luck: 6,
    maxLuck: 6,
    humanity: 50,
    maxHumanity: 50,
  },
  {
    name: 'Trzykrotny Król Szczurów z Dolnego Portu i Doków',
    role: 'Solo',
    roleRank: 4,
    hp: 31,
    maxHp: 45,
    money: 640,
    headArmor: 11,
    maxHeadArmor: 11,
    bodyArmor: 7,
    maxBodyArmor: 11,
    luck: 5,
    maxLuck: 6,
    humanity: 40,
    maxHumanity: 50,
  },
];

for (const character of characters) {
  await prisma.character.upsert({
    where: { name: character.name },
    update: character,
    create: character,
  });
}

const items = [
  {
    name: 'Ciężki pistolet',
    kind: ItemKind.WEAPON,
    price: 100,
    damage: '3k6',
    rateOfFire: 2,
    magazineSize: 8,
    hands: 1,
    concealable: true,
    melee: false,
    quality: ItemQuality.STANDARD,
    skill: 'Broń krótka',
    description: 'Porysowany, ale nigdy się nie zaciął.',
  },
  {
    name: 'Kurtka z Doków',
    kind: ItemKind.ARMOR,
    price: 100,
    bodyArmor: 11,
    armorPenalty: 0,
    description: 'Pachnie solą i smarem.',
  },
  {
    name: 'Oko Sowy',
    kind: ItemKind.CYBERWARE,
    price: 500,
    effect: 'Widzisz w ciemności jak w dzień.',
    slot: CyberwareSlot.EYE,
    installSite: InstallSite.CLINIC,
    humanityLoss: '2k6',
  },
  {
    name: 'Naboje pistoletowe',
    kind: ItemKind.AMMO,
    price: 10,
    effect: 'Paczka 10 sztuk.',
  },
  {
    name: 'Latarka',
    kind: ItemKind.GEAR,
    price: 20,
  },
];

for (const item of items) {
  await prisma.item.upsert({
    where: { name: item.name },
    update: item,
    create: item,
  });
}

const backpacks = [
  {
    characterName: 'Iskra',
    ownedItems: [
      { itemName: 'Ciężki pistolet', ammo: 6, equipped: true },
      { itemName: 'Ciężki pistolet', ammo: 1 },
      { itemName: 'Kurtka z Doków', equipped: true },
      { itemName: 'Oko Sowy' },
      { itemName: 'Naboje pistoletowe', quantity: 3 },
    ],
  },
  {
    characterName: 'Trzykrotny Król Szczurów z Dolnego Portu i Doków',
    ownedItems: [{ itemName: 'Ciężki pistolet', ammo: 8 }],
  },
];

for (const { characterName, ownedItems } of backpacks) {
  const count = await prisma.ownedItem.count({
    where: { character: { name: characterName } },
  });
  if (count > 0) continue;

  for (const { itemName, ...state } of ownedItems) {
    await prisma.ownedItem.create({
      data: {
        ...state,
        character: { connect: { name: characterName } },
        item: { connect: { name: itemName } },
      },
    });
  }
}

await prisma.$disconnect();
