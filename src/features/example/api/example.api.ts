import { httpClient } from '@/lib/httpClient';
import { exampleItemSchema } from '../schemas/example.schema';
import type { CreateExampleInput, ExampleItem } from '../types/example.types';

export const exampleApi = {
  async list(): Promise<ExampleItem[]> {
    const data = await httpClient.get<unknown[]>('/examples');
    return data.map((item) => exampleItemSchema.parse(item));
  },

  async create(input: CreateExampleInput): Promise<ExampleItem> {
    const data = await httpClient.post<unknown>('/examples', input);
    return exampleItemSchema.parse(data);
  },
};
