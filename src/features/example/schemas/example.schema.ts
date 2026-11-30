import { z } from 'zod';

export const exampleItemSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  completed: z.boolean(),
});

export const createExampleSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, 'Tiêu đề cần ít nhất 2 ký tự')
    .max(120, 'Tiêu đề tối đa 120 ký tự'),
});

export type ExampleItemSchema = z.infer<typeof exampleItemSchema>;
export type CreateExampleSchema = z.infer<typeof createExampleSchema>;
