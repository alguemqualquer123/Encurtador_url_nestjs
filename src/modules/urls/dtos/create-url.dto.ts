
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const CreateUrlSchema = z.object({
    originalUrl: z.string().url(),
    shortCode: z.string().min(3).optional(),
});

export class CreateUrlDto extends createZodDto(CreateUrlSchema) { }
