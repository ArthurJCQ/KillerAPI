import { cx } from '@/helpers';

import { type HeadingProps } from './heading-props';

interface H2Props extends HeadingProps {}

export function H2({ children, className }: H2Props) {
  return (
    <h2
      className={cx(
        'scroll-m-20 pb-2 text-3xl font-semibold tracking-tight first:mt-0',
        className,
      )}
    >
      {children}
    </h2>
  );
}
