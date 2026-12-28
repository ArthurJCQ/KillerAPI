import { cx } from '@/helpers';

import { type HeadingProps } from './heading-props';

interface H3Props extends HeadingProps {}

export function H3({ children, className }: H3Props) {
  return (
    <h3
      className={cx(
        'scroll-m-20 text-2xl font-semibold tracking-tight',
        className,
      )}
    >
      {children}
    </h3>
  );
}
