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
  })
  .meta({ id: 'CharacterDetails' });

export type CharacterParams = z.infer<typeof characterParamsSchema>;
