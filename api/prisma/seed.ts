import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';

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

await prisma.$disconnect();
