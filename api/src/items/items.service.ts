import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class ItemsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(characterId: number) {
    const character = await this.prisma.character.findUnique({
      where: { id: characterId },
    });
    if (!character) {
      throw new NotFoundException('Character not found');
    }

    return this.prisma.ownedItem.findMany({
      where: { characterId, quantity: { gt: 0 } },
      include: { item: true },
      orderBy: { id: 'asc' },
    });
  }

  async findOne(characterId: number, ownedItemId: number) {
    const character = await this.prisma.character.findUnique({
      where: { id: characterId },
    });
    if (!character) {
      throw new NotFoundException('Character not found');
    }

    const ownedItem = await this.prisma.ownedItem.findFirst({
      where: { id: ownedItemId, characterId },
      include: { item: true },
    });
    if (!ownedItem) {
      throw new NotFoundException('Owned item not found');
    }

    return ownedItem;
  }
}
