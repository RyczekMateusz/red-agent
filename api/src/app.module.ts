import { Module, StandardSchemaSerializerInterceptor } from '@nestjs/common';
import { HealthModule } from './health/health.module.js';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module.js';
import { envSchema } from './config/env.schema.js';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { join } from 'node:path';
import { ServeStaticModule } from '@nestjs/serve-static';
import { CharactersModule } from './characters/characters.module.js';
import { ItemsModule } from './items/items.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, validationSchema: envSchema }),
    ServeStaticModule.forRoot({
      rootPath: join(import.meta.dirname, '..', '..', 'web', 'dist'),
      exclude: ['/api/{*splat}'],
    }),
    HealthModule,
    PrismaModule,
    CharactersModule,
    ItemsModule,
  ],
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: StandardSchemaSerializerInterceptor,
    },
  ],
})
export class AppModule {}
