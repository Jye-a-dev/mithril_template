import m, { type ClosureComponent } from 'mithril';
import { CheckCircle2, Circle, Plus, Trash2 } from 'lucide';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/utils/cn';
import { exampleStore } from '../stores/example.store';

export const ExampleList: ClosureComponent = () => ({
  view: () =>
    m('section', { class: 'rounded-xl border border-slate-200 bg-white p-6 shadow-xs' }, [
      m('div', { class: 'mb-4 flex items-center justify-between' }, [
        m('h2', { class: 'text-lg font-semibold text-slate-900' }, 'Danh sách mẫu (Feature Store)'),
        m(
          'span',
          { class: 'rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700' },
          `${exampleStore.items.filter((item) => item.completed).length}/${exampleStore.items.length} hoàn thành`,
        ),
      ]),

      m(
        'form',
        {
          class: 'mb-4 flex flex-col gap-2 sm:flex-row',
          onsubmit: (e: SubmitEvent) => {
            e.preventDefault();
            exampleStore.addItem();
          },
        },
        [
          m('input', {
            type: 'text',
            value: exampleStore.draftTitle,
            placeholder: 'Nhập công việc mới...',
            oninput: (e: InputEvent) => {
              exampleStore.setDraftTitle((e.target as HTMLInputElement).value);
            },
            class:
              'flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none',
          }),
          m(Button, { type: 'submit', variant: 'primary' }, [
            m(Icon, { icon: Plus, size: 16 }),
            'Thêm',
          ]),
        ],
      ),

      exampleStore.error && m('p', { class: 'mb-4 text-xs text-rose-600' }, exampleStore.error),

      m(
        'ul',
        { class: 'divide-y divide-slate-100' },
        exampleStore.items.map((item) =>
          m('li', { key: item.id, class: 'flex items-center justify-between gap-3 py-3' }, [
            m(
              'button',
              {
                type: 'button',
                onclick: () => exampleStore.toggleItem(item.id),
                class: 'flex flex-1 cursor-pointer items-center gap-3 text-left',
              },
              [
                m(Icon, {
                  icon: item.completed ? CheckCircle2 : Circle,
                  size: 18,
                  class: item.completed ? 'text-emerald-600' : 'text-slate-400',
                }),
                m(
                  'span',
                  {
                    class: cn(
                      'text-sm',
                      item.completed ? 'text-slate-400 line-through' : 'text-slate-800',
                    ),
                  },
                  item.title,
                ),
              ],
            ),
            m(
              'button',
              {
                type: 'button',
                'aria-label': `Xóa ${item.title}`,
                onclick: () => exampleStore.removeItem(item.id),
                class:
                  'cursor-pointer rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600',
              },
              m(Icon, { icon: Trash2, size: 16 }),
            ),
          ]),
        ),
      ),
    ]),
});
