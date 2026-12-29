import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { applyDamage, applyHeal, getWoundState } from './hp.js';
import { Character } from '../generated/prisma/client.js';

@Injectable()
export class CharactersService {
  constructor(private readonly prisma: PrismaService) {}

  private toDetails(character: Character) {
    return {
      ...character,
      ...getWoundState({ hp: character.hp, maxHp: character.maxHp }),
    };
  }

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
    return this.toDetails(character);
  }

  async damage(id: number, amount: number) {
    const character = await this.findOne(id);
    const updated = await this.prisma.character.update({
      where: { id },
      data: { hp: applyDamage({ hp: character.hp, amount }) },
    });
    return this.toDetails(updated);
  }

  async heal(id: number, amount: number) {
    const character = await this.findOne(id);
    const updated = await this.prisma.character.update({
      where: { id },
      data: {
        hp: applyHeal({ hp: character.hp, amount, maxHp: character.maxHp }),
      },
    });
    return this.toDetails(updated);
  }
}
