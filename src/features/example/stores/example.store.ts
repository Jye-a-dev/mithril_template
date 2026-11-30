import m from 'mithril';
import { createExampleSchema } from '../schemas/example.schema';
import type { ExampleItem } from '../types/example.types';

interface ExampleState {
  items: ExampleItem[];
  draftTitle: string;
  error: string | null;
}

const state: ExampleState = {
  items: [
    { id: '1', title: 'Khởi tạo kiến trúc Thin Routes + Feature-Based', completed: true },
    { id: '2', title: 'Xác thực biến môi trường với Zod v4', completed: true },
    { id: '3', title: 'Tích hợp Tailwind CSS v4 & Lucide Icons', completed: false },
  ],
  draftTitle: '',
  error: null,
};

export const exampleStore = {
  get items(): readonly ExampleItem[] {
    return state.items;
  },

  get draftTitle(): string {
    return state.draftTitle;
  },

  get error(): string | null {
    return state.error;
  },

  setDraftTitle(value: string): void {
    state.draftTitle = value;
    if (state.error) {
      state.error = null;
    }
  },

  addItem(): void {
    const parsed = createExampleSchema.safeParse({ title: state.draftTitle });
    if (!parsed.success) {
      state.error = parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ';
      return;
    }

    state.items = [
      {
        id: crypto.randomUUID(),
        title: parsed.data.title,
        completed: false,
      },
      ...state.items,
    ];
    state.draftTitle = '';
    state.error = null;
    m.redraw();
  },

  toggleItem(id: string): void {
    state.items = state.items.map((item) =>
      item.id === id ? { ...item, completed: !item.completed } : item,
    );
  },

  removeItem(id: string): void {
    state.items = state.items.filter((item) => item.id !== id);
  },
};
