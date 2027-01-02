import z from 'zod';
import { characterParamsSchema } from '../characters/characters.schemas.js';
import {
  CyberwareSlot,
  InstallSite,
  ItemKind,
  ItemQuality,
} from '../generated/prisma/client.js';

export const itemSchema = z
  .object({
    id: z.int(),
    name: z.string(),
    kind: z.enum(ItemKind),
    price: z.int(),
    effect: z.string().nullable(),
    description: z.string().nullable(),
    source: z.string().nullable(),
    damage: z.string().nullable(),
    rateOfFire: z.int().nullable(),
    magazineSize: z.int().nullable(),
    hands: z.int().nullable(),
    concealable: z.boolean().nullable(),
    melee: z.boolean().nullable(),
    quality: z.enum(ItemQuality).nullable(),
    skill: z.string().nullable(),
    headArmor: z.int().nullable(),
    bodyArmor: z.int().nullable(),
    armorPenalty: z.int().nullable(),
    slot: z.enum(CyberwareSlot).nullable(),
    installSite: z.enum(InstallSite).nullable(),
    humanityLoss: z.string().nullable(),
  })
  .meta({ id: 'Item' });

export const ownedItemSchema = z
  .object({
    id: z.int(),
    ammo: z.int().nullable(),
    quantity: z.int(),
    equipped: z.boolean(),
    note: z.string().nullable(),
    item: itemSchema,
  })
  .meta({ id: 'OwnedItem' });

export const ownedItemParamsSchema = z.object({
  ...characterParamsSchema.shape,
  ownedItemId: z.coerce.number().pipe(z.int32().positive()),
});

export const ammoChangeSchema = z
  .object({
    delta: z.literal([-1, -10, 1]),
  })
  .meta({ id: 'AmmoChange' });

export const updateOwnedItemSchema = z
  .object({
    equipped: z.boolean().optional(),
    note: z.string().trim().max(200).nullable().optional(),
  })
  .meta({ id: 'UpdateOwnedItem' });

export const quantityChangeSchema = z
  .object({ delta: z.literal([-1, 1]) })
  .meta({ id: 'QuantityChange' });

export type OwnedItemParams = z.infer<typeof ownedItemParamsSchema>;
export type AmmoChange = z.infer<typeof ammoChangeSchema>;
export type UpdateOwnedItem = z.infer<typeof updateOwnedItemSchema>;
export type QuantityChange = z.infer<typeof quantityChangeSchema>;
