import { Module } from '@nestjs/common';
import { CharactersController } from './characters.controller.js';
import { CharactersService } from './characters.service.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  controllers: [CharactersController],
  providers: [CharactersService],
  imports: [PrismaModule],
})
export class CharactersModule {}
