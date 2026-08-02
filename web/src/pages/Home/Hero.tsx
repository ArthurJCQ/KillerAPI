import { useTranslation } from '@miskoune/translate';

import MobileLeftSide from '@/assets/images/mobile-left-side.jpg';
import MobileRightSide from '@/assets/images/mobile-right-side.jpg';
import { H1 } from '@/components/Typography';

import { AppStoreLinks } from './AppStoreLinks';

function Crosshair({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="40" />
      <circle cx="50" cy="50" r="24" strokeDasharray="6 8" />
      <line x1="50" y1="2" x2="50" y2="22" />
      <line x1="50" y1="78" x2="50" y2="98" />
      <line x1="2" y1="50" x2="22" y2="50" />
      <line x1="78" y1="50" x2="98" y2="50" />
      <circle cx="50" cy="50" r="3" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-24 pb-16">
      {/* Decorative crosshairs */}
      <Crosshair className="absolute top-28 left-[6%] w-24 h-24 text-blood/15 animate-crosshair pointer-events-none" />
      <Crosshair className="absolute bottom-16 right-[4%] w-40 h-40 text-blood/10 animate-crosshair pointer-events-none [animation-direction:reverse]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-12 items-center">
          {/* Left Side - Text Content */}
          <div className="text-center lg:text-left animate-fade-up">
            {/* Badge */}
            <div className="inline-block mb-8">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-blood/10 text-blood-light rounded-full text-sm font-semibold border border-blood/30">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-blood animate-ping opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-blood" />
                </span>
                {t('home.badge')}
              </span>
            </div>

            {/* Main Title */}
            <H1 className="mb-6 text-5xl md:text-7xl font-black leading-[1.05]">
              <span className="bg-gradient-to-br from-white via-red-100 to-blood-light bg-clip-text text-transparent">
                {t('home.title')}
              </span>
            </H1>

            {/* Tagline */}
            <p className="text-xl md:text-2xl text-gray-200 font-medium mb-4">
              {t('home.tagline')}
            </p>

            {/* Description */}
            <p className="text-gray-400 max-w-xl mx-auto lg:mx-0 mb-10">
              {t('home.description')}
            </p>

            {/* App Store Links */}
            <div className="flex flex-col md:flex-row items-center justify-center lg:justify-start gap-4 mb-8">
              <AppStoreLinks />
            </div>
          </div>

          {/* Right Side - Mobile Images Side by Side */}
          <div className="relative flex items-center justify-center lg:justify-end">
            {/* Glow effect behind phones */}
            <div className="absolute inset-0 bg-blood/20 blur-3xl rounded-full" />

            {/* Phone Images Container */}
            <div className="relative flex items-center gap-2">
              {/* Left Phone Frame */}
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

              {/* Connection line */}
              <div className="relative flex items-center">
                <div className="w-2 h-0.5 bg-gradient-to-r from-blood to-blood-light animate-pulse" />
                <div className="absolute left-1/2 -translate-x-1/2 w-2 h-2 bg-blood rounded-full animate-pulse" />
              </div>

              {/* Right Phone Frame */}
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
