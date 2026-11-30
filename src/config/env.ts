import { z } from 'zod';

const envSchema = z.object({
  VITE_APP_URL: z.url({ message: 'VITE_APP_URL must be a valid URL' }),
  VITE_API_BASE_URL: z.url({ message: 'VITE_API_BASE_URL must be a valid URL' }),
});

const parsed = envSchema.safeParse(import.meta.env);

if (!parsed.success) {
  const details = parsed.error.issues
    .map((issue) => `${issue.path.join('.') || 'env'}: ${issue.message}`)
    .join('; ');
  throw new Error(`Invalid environment configuration: ${details}`);
}

export const env = parsed.data;
export type Env = z.infer<typeof envSchema>;
