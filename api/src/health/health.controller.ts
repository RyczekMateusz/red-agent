import { Controller, Get } from '@nestjs/common';
import { HealthService } from './health.service.js';
import { JsonResponse } from '../json-response.js';
import { healthSchema } from './health.schemas.js';

@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  @JsonResponse(healthSchema)
  check() {
    return this.healthService.check();
  }
}
