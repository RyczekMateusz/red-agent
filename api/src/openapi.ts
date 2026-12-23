import { writeFile } from 'node:fs/promises';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module.js';
import { configureApp } from './configure-app.js';

const app = await NestFactory.create(AppModule, {
  preview: true,
  logger: ['error'],
});
configureApp(app);

const config = new DocumentBuilder().setTitle('RED Agent').build();
const document = SwaggerModule.createDocument(app, config);
await writeFile('openapi.json', JSON.stringify(document, null, 2) + '\n');
