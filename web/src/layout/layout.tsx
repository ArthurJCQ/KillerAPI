import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

import { useLocale } from '@/helpers/locale';

import { Footer } from './footer';
import { Header } from './header';

export function Layout() {
  const location = useLocation();
  const locale = useLocale();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  return (
    <div key={locale} className="flex flex-col min-h-screen">
      <Header />
      <div className="flex-1 w-full mx-auto">
        <section className="mx-auto">
          <Outlet />
        </section>
      </div>
      <Footer />
    </div>
  );
}
