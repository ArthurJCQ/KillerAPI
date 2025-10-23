import { Outlet } from 'react-router-dom';

import { classNames } from '@/helpers';

import { Footer } from './Footer';

export function Layout() {
  return (
    <div className="flex flex-col min-h-screen">
      <div className={classNames('flex-1 w-full mx-auto')}>
        <section className="mx-auto">
          <Outlet />
        </section>
      </div>
      <Footer />
    </div>
  );
}
