import m, { type ClosureComponent } from 'mithril';
import { Layers } from 'lucide';
import { Icon } from '@/components/ui/Icon';

export const MainLayout: ClosureComponent = () => ({
  view: ({ children }) =>
    m('div', { class: 'flex min-h-screen flex-col bg-slate-50 text-slate-900' }, [
      m(
        'header',
        { class: 'sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur' },
        m(
          'div',
          { class: 'mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6' },
          [
            m(
              m.route.Link,
              {
                href: '/',
                class: 'flex items-center gap-2 font-semibold text-slate-900',
              },
              [m(Icon, { icon: Layers, size: 20, class: 'text-indigo-600' }), 'Mithril SPA'],
            ),
            m('nav', { class: 'flex items-center gap-4 text-sm text-slate-600' }, [
              m(m.route.Link, { href: '/', class: 'hover:text-indigo-600' }, 'Trang chủ'),
            ]),
          ],
        ),
      ),
      m('main', { class: 'mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6' }, children),
      m(
        'footer',
        { class: 'border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500' },
        'Mithril.js + TypeScript + Tailwind CSS v4',
      ),
    ]),
});
