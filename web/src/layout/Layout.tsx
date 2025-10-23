import { Outlet } from 'react-router-dom';

import { classNames } from '@/helpers/utils';

export function Layout() {
  return (
    <div className="flex h-full">
      <div className={classNames('w-full mx-auto')}>
        <section className="mx-auto">
          <Outlet />
        </section>
      </div>
    </div>
  );
}
