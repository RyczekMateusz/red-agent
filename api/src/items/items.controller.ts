import { Controller, Get, Param } from '@nestjs/common';
import { ItemsService } from './items.service.js';
import {
  type CharacterParams,
  characterParamsSchema,
} from '../characters/characters.schemas.js';
import {
  ownedItemParamsSchema,
  ownedItemSchema,
  type OwnedItemParams,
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
}
