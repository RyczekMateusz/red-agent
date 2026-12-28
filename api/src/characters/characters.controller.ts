import { Controller, Get, Param } from '@nestjs/common';
import { CharactersService } from './characters.service.js';
import {
  characterDetailsSchema,
  type CharacterParams,
  characterParamsSchema,
  characterSummarySchema,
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
}
