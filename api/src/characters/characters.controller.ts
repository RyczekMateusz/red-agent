import { Body, Controller, Get, HttpCode, Param, Post } from '@nestjs/common';
import { CharactersService } from './characters.service.js';
import {
  type CounterParams,
  type CharacterParams,
  type HpChange,
  type CounterChange,
  characterDetailsSchema,
  characterParamsSchema,
  characterSummarySchema,
  hpChangeSchema,
  counterParamsSchema,
  counterChangeSchema,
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

  @Post(':id/counters/:counter')
  @JsonResponse(characterDetailsSchema)
  @HttpCode(200)
  changeCounter(
    @Param({ schema: counterParamsSchema }) params: CounterParams,
    @Body({ schema: counterChangeSchema }) body: CounterChange,
  ) {
    return this.charactersService.changeCounter(
      params.id,
      params.counter,
      body.delta,
    );
  }
}
