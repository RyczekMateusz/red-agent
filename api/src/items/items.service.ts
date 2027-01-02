import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { type AmmoChange } from './items.schemas.js';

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

  async changeAmmo(
    characterId: number,
    ownedItemId: number,
    delta: AmmoChange['delta'],
  ) {
    const ownedItem = await this.findOne(characterId, ownedItemId);
    const { magazineSize } = ownedItem.item;
    if (magazineSize === null) {
      throw new ConflictException('Item does not have ammo');
    }
    const { count } = await this.prisma.ownedItem.updateMany({
      where: {
        id: ownedItemId,
        characterId,
        ammo: delta === 1 ? { lt: magazineSize } : { gte: -delta },
      },
      data: { ammo: { increment: delta } },
    });
    if (count === 0) {
      throw new ConflictException(
        delta === 1 ? 'Magazine is full' : 'Not enough ammo',
      );
    }
    return this.findOne(characterId, ownedItemId);
  }

  async reload(characterId: number, ownedItemId: number) {
    const ownedItem = await this.findOne(characterId, ownedItemId);
    const { magazineSize } = ownedItem.item;
    if (magazineSize === null) {
      throw new ConflictException('Item does not have ammo');
    }
    await this.prisma.ownedItem.update({
      where: {
        id: ownedItemId,
        characterId,
      },
      data: { ammo: { set: magazineSize } },
    });

    return this.findOne(characterId, ownedItemId);
  }
}
