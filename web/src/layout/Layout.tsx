import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

import { classNames } from '@/helpers';

import { Footer } from './Footer';
import { Header } from './Header';

export function Layout() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className={classNames('flex-1 w-full mx-auto pt-16')}>
        <section className="mx-auto">
          <Outlet />
        </section>
      </div>
      <Footer />
    </div>
  );
}
