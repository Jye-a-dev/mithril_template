import m, { type ClosureComponent } from 'mithril';
import { MainLayout } from '@/layouts/MainLayout';

export const NotFoundPage: ClosureComponent = () => ({
  view: () =>
    m(MainLayout, [
      m('div', { class: 'flex flex-col items-center justify-center py-20 text-center' }, [
        m('p', { class: 'text-sm font-semibold text-indigo-600' }, '404'),
        m('h1', { class: 'mt-2 text-2xl font-bold text-slate-900' }, 'Không tìm thấy trang'),
        m(
          'p',
          { class: 'mt-2 text-sm text-slate-600' },
          'Đường dẫn bạn truy cập không tồn tại hoặc đã bị di chuyển.',
        ),
        m(
          m.route.Link,
          {
            href: '/',
            class:
              'mt-6 inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700',
          },
          'Quay về trang chủ',
        ),
      ]),
    ]),
});
