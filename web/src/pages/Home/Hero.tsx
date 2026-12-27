import MobileLeftSide from '@/assets/images/mobile-left-side.jpg';
import MobileRightSide from '@/assets/images/mobile-right-side.jpg';
import { H1 } from '@/components/h1';
import { useTranslation } from '@/translations/translate';

import { AppStoreLinks } from './app-store-links';
import { Crosshair } from './crosshair';

export function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-24 pb-16">
      <Crosshair className="absolute top-28 left-[6%] w-24 h-24 text-blood/15 animate-crosshair pointer-events-none" />
      <Crosshair className="absolute bottom-16 right-[4%] w-40 h-40 text-blood/10 animate-crosshair pointer-events-none [animation-direction:reverse]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-12 items-center">
          <div className="text-center lg:text-left animate-fade-up">
            <div className="inline-block mb-8">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-blood/10 text-blood-light rounded-full text-sm font-semibold border border-blood/30">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-blood animate-ping opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-blood" />
                </span>
                {t('home.badge')}
              </span>
            </div>

            <H1 className="mb-6 text-5xl md:text-7xl font-black leading-[1.05]">
              <span className="bg-gradient-to-br from-white via-red-100 to-blood-light bg-clip-text text-transparent">
                {t('home.title')}
              </span>
            </H1>

            <p className="text-xl md:text-2xl text-gray-200 font-medium mb-4">
              {t('home.tagline')}
            </p>

            <p className="text-gray-400 max-w-xl mx-auto lg:mx-0 mb-10">
              {t('home.description')}
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center lg:justify-start gap-4 mb-8">
              <AppStoreLinks />
            </div>
          </div>

          <div className="relative flex items-center justify-center lg:justify-end">
            <div className="absolute inset-0 bg-blood/20 blur-3xl rounded-full" />

            <div className="relative flex items-center gap-2">
              <div className="relative animate-float">
                <div className="relative bg-zinc-900 rounded-[2.5rem] p-2 shadow-2xl border-4 border-zinc-800">
                  <div className="relative bg-black rounded-[2rem] overflow-hidden">
                    <img
                      src={MobileLeftSide}
                      alt={t('home.hero.phone.lobby')}
                      className="w-full h-auto"
                    />
                  </div>
                </div>
              </div>

              <div className="relative flex items-center">
                <div className="w-2 h-0.5 bg-gradient-to-r from-blood to-blood-light animate-pulse" />
                <div className="absolute left-1/2 -translate-x-1/2 w-2 h-2 bg-blood rounded-full animate-pulse" />
              </div>

              <div className="relative animate-float-delayed">
                <div className="relative bg-zinc-900 rounded-[2.5rem] p-2 shadow-2xl border-4 border-zinc-800">
                  <div className="relative bg-black rounded-[2rem] overflow-hidden">
                    <img
                      src={MobileRightSide}
                      alt={t('home.hero.phone.game')}
                      className="w-full h-auto"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
