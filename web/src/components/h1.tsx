import { cx } from '@/helpers';

import { type HeadingProps } from './heading-props';

interface H1Props extends HeadingProps {}

export function H1({ children, className }: H1Props) {
  return (
    <h1
      className={cx(
        'scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl whitespace-pre-line',
        className,
      )}
    >
      {children}
    </h1>
  );
}
