import m, { type ClosureComponent } from 'mithril';
import { ExampleList } from '@/features/example';
import { MainLayout } from '@/layouts/MainLayout';

export const HomePage: ClosureComponent = () => ({
  view: () =>
    m(MainLayout, [
      m('div', { class: 'space-y-6' }, [
        m('div', { class: 'space-y-2' }, [
          m('h1', { class: 'text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl' }, [
            'Mithril.js Production Template',
          ]),
          m(
            'p',
            { class: 'text-sm text-slate-600' },
            'Kiến trúc Thin Routes + Feature-Based Hybrid tối ưu cho SPA siêu nhẹ với TypeScript strict, Tailwind CSS v4 và Zod v4.',
          ),
        ]),
        m(ExampleList),
      ]),
    ]),
});
