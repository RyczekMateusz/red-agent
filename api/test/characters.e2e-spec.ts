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
    await prisma.character.create({
      data: { ...stats, name: 'Iskra', role: 'Technik' },
    });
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
});
