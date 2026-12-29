import { z } from 'zod';

export const characterParamsSchema = z.object({
  id: z.coerce.number().pipe(z.int32().positive()),
});

export const characterSummarySchema = z
  .object({
    id: z.int(),
    name: z.string(),
    role: z.string(),
  })
  .meta({ id: 'CharacterSummary' });

export const characterDetailsSchema = z
  .object({
    ...characterSummarySchema.shape,
    roleRank: z.int(),
    hp: z.int(),
    maxHp: z.int(),
    money: z.int(),
    humanity: z.int(),
    maxHumanity: z.int(),
    bodyArmor: z.int(),
    maxBodyArmor: z.int(),
    headArmor: z.int(),
    maxHeadArmor: z.int(),
    luck: z.int(),
    maxLuck: z.int(),
    woundState: z.enum(['none', 'light', 'serious', 'mortal']),
    actionPenalty: z.int(),
  })
  .meta({ id: 'CharacterDetails' });

export const hpChangeSchema = z
  .object({
    amount: z.int32().positive(),
  })
  .meta({ id: 'HpChange' });

export const counterParamsSchema = z.object({
  ...characterParamsSchema.shape,
  counter: z.enum(['headArmor', 'bodyArmor', 'luck', 'humanity']),
});

export const counterChangeSchema = z
  .object({
    delta: z.literal([-1, 1]),
  })
  .meta({ id: 'CounterChange' });

export type CharacterParams = z.infer<typeof characterParamsSchema>;
export type HpChange = z.infer<typeof hpChangeSchema>;
export type CounterParams = z.infer<typeof counterParamsSchema>;
export type CounterChange = z.infer<typeof counterChangeSchema>;
