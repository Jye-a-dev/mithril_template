import type { RouteDefs } from 'mithril';
import { HomePage } from './HomePage';
import { NotFoundPage } from './NotFoundPage';

export const routes: RouteDefs = {
  '/': HomePage,
  '/:404...': NotFoundPage,
};
