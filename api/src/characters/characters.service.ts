import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class CharactersService {
  constructor(private readonly prisma: PrismaService) {}

  findMany() {
    return this.prisma.character.findMany({
      select: { id: true, name: true, role: true },
      orderBy: { id: 'asc' },
    });
  }

  async findOne(id: number) {
    const character = await this.prisma.character.findUnique({ where: { id } });
    if (!character) {
      throw new NotFoundException('Character not found');
    }
    return character;
  }
}
