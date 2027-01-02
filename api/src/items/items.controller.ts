import {
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ItemsService } from './items.service.js';
import {
  type CharacterParams,
  characterParamsSchema,
} from '../characters/characters.schemas.js';
import {
  type AmmoChange,
  ammoChangeSchema,
  ownedItemParamsSchema,
  ownedItemSchema,
  type OwnedItemParams,
  updateOwnedItemSchema,
  type UpdateOwnedItem,
  quantityChangeSchema,
  type QuantityChange,
} from './items.schemas.js';
import { JsonResponse } from '../json-response.js';
import z from 'zod';

@Controller('characters/:id/items')
export class ItemsController {
  constructor(private readonly itemsService: ItemsService) {}

  @Get()
  @JsonResponse(z.array(ownedItemSchema))
  findAll(@Param({ schema: characterParamsSchema }) params: CharacterParams) {
    return this.itemsService.findAll(params.id);
  }

  @Get(':ownedItemId')
  @JsonResponse(ownedItemSchema)
  findOne(@Param({ schema: ownedItemParamsSchema }) params: OwnedItemParams) {
    return this.itemsService.findOne(params.id, params.ownedItemId);
  }

  @Post(':ownedItemId/ammo')
  @JsonResponse(ownedItemSchema)
  @HttpCode(200)
  fireAmmo(
    @Param({ schema: ownedItemParamsSchema }) params: OwnedItemParams,
    @Body({ schema: ammoChangeSchema }) body: AmmoChange,
  ) {
    return this.itemsService.changeAmmo(
      params.id,
      params.ownedItemId,
      body.delta,
    );
  }

  @Post(':ownedItemId/reload')
  @JsonResponse(ownedItemSchema)
  @HttpCode(200)
  reload(@Param({ schema: ownedItemParamsSchema }) params: OwnedItemParams) {
    return this.itemsService.reload(params.id, params.ownedItemId);
  }

  @Patch(':ownedItemId')
  @JsonResponse(ownedItemSchema)
  update(
    @Param({ schema: ownedItemParamsSchema }) params: OwnedItemParams,
    @Body({ schema: updateOwnedItemSchema }) body: UpdateOwnedItem,
  ) {
    return this.itemsService.update(params.id, params.ownedItemId, body);
  }

  @Post(':ownedItemId/quantity')
  @JsonResponse(ownedItemSchema)
  @HttpCode(200)
  changeQuantity(
    @Param({ schema: ownedItemParamsSchema }) params: OwnedItemParams,
    @Body({ schema: quantityChangeSchema }) body: QuantityChange,
  ) {
    return this.itemsService.changeQuantity(
      params.id,
      params.ownedItemId,
      body.delta,
    );
  }
}
