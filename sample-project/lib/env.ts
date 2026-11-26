// Sesuai CLAUDE.md §5: semua env lewat sini, fail-fast.
import { z } from 'zod';
export const env = z.object({
  DATABASE_URL: z.string().min(1),
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
}).parse(process.env);
