import { Body, Controller, Get, HttpCode, Param, Post } from '@nestjs/common';
import { CharactersService } from './characters.service.js';
import {
  characterDetailsSchema,
  type CharacterParams,
  type HpChange,
  characterParamsSchema,
  characterSummarySchema,
  hpChangeSchema,
} from './characters.schemas.js';
import { JsonResponse } from '../json-response.js';
import z from 'zod';

@Controller('characters')
export class CharactersController {
  constructor(private readonly charactersService: CharactersService) {}

  @Get()
  @JsonResponse(z.array(characterSummarySchema))
  findAll() {
    return this.charactersService.findMany();
  }

  @Get(':id')
  @JsonResponse(characterDetailsSchema)
  findOne(@Param({ schema: characterParamsSchema }) params: CharacterParams) {
    return this.charactersService.findOne(params.id);
  }

  @Post(':id/damage')
  @JsonResponse(characterDetailsSchema)
  @HttpCode(200)
  damage(
    @Param({ schema: characterParamsSchema }) params: CharacterParams,
    @Body({ schema: hpChangeSchema }) body: HpChange,
  ) {
    return this.charactersService.damage(params.id, body.amount);
  }

  @Post(':id/heal')
  @JsonResponse(characterDetailsSchema)
  @HttpCode(200)
  heal(
    @Param({ schema: characterParamsSchema }) params: CharacterParams,
    @Body({ schema: hpChangeSchema }) body: HpChange,
  ) {
    return this.charactersService.heal(params.id, body.amount);
  }
}
