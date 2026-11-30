import m, { type ClosureComponent } from 'mithril';
import type { IconNode } from 'lucide';
import { cn } from '@/utils/cn';

export interface IconAttrs {
  icon: IconNode;
  size?: number;
  class?: string;
}

export const Icon: ClosureComponent<IconAttrs> = () => ({
  view: ({ attrs }) => {
    const size = attrs.size ?? 18;
    return m(
      'svg',
      {
        xmlns: 'http://www.w3.org/2000/svg',
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': 2,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        class: cn('shrink-0', attrs.class),
        'aria-hidden': 'true',
      },
      attrs.icon.map(([tag, nodeAttrs]) => m(tag, nodeAttrs)),
    );
  },
});
