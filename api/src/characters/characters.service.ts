import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { applyDamage, applyHeal, getWoundState } from './hp.js';
import { Character } from '../generated/prisma/client.js';
import { CounterChange, CounterParams } from './characters.schemas.js';

const MAX_ATTEMPTS = 10;
const MAX_FIELD = {
  headArmor: 'maxHeadArmor',
  bodyArmor: 'maxBodyArmor',
  luck: 'maxLuck',
  humanity: 'maxHumanity',
} as const;
const MIN_VALUE = {
  headArmor: 0,
  bodyArmor: 0,
  luck: 0,
  humanity: -50,
} as const;

@Injectable()
export class CharactersService {
  constructor(private readonly prisma: PrismaService) {}

  private toDetails(character: Character) {
    return {
      ...character,
      ...getWoundState({ hp: character.hp, maxHp: character.maxHp }),
    };
  }

  private async changeHp(
    id: number,
    calculate: (character: Character) => number,
  ) {
    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
      const character = await this.findOne(id);
      const { count } = await this.prisma.character.updateMany({
        where: { id, hp: character.hp },
        data: { hp: calculate(character) },
      });
      if (count === 1) {
        return this.findOne(id);
      }
    }
    throw new ConflictException('HP is changing too fast, try again');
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

  damage(id: number, amount: number) {
    return this.changeHp(id, ({ hp }) => applyDamage({ hp, amount }));
  }

  heal(id: number, amount: number) {
    return this.changeHp(id, ({ hp, maxHp }) =>
      applyHeal({ hp, maxHp, amount }),
    );
  }

  async changeCounter(
    id: number,
    counter: CounterParams['counter'],
    delta: CounterChange['delta'],
  ) {
    const max = this.prisma.character.fields[MAX_FIELD[counter]];
    const { count } = await this.prisma.character.updateMany({
      where: {
        id,
        [counter]: delta === 1 ? { lt: max } : { gt: MIN_VALUE[counter] },
      },
      data: { [counter]: { increment: delta } },
    });
    const character = await this.findOne(id);
    if (count === 0) {
      throw new ConflictException(`${counter} is already at its limit`);
    }
    return character;
  }
}
