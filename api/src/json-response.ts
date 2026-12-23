import { applyDecorators, SerializeOptions } from '@nestjs/common';
import { ApiResponse } from '@nestjs/swagger';
import { z } from 'zod';

export function JsonResponse(schema: z.ZodType, status = 200) {
  const itemSchema = schema instanceof z.ZodArray ? schema.element : schema;
  return applyDecorators(
    SerializeOptions({ schema: itemSchema as z.ZodType }),
    ApiResponse({ status, standardSchema: schema }),
  );
}
