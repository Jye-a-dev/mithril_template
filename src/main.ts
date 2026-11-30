import m from 'mithril';
import '@/styles/main.css';
import '@/config/env';
import { routes } from '@/routes';

const root = document.getElementById('app');

if (!root) {
  throw new Error('Root element #app not found');
}

m.route.prefix = '';
m.route(root, '/', routes);
