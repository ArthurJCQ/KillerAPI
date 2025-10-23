import MobileLeftSide from '@/assets/images/mobile-left-side.jpg';
import MobileRightSide from '@/assets/images/mobile-right-side.jpg';
import { Typography } from '@/components/Typography';
import { useTranslation } from '@/translations';

import { AppStoreLinks } from './AppStoreLinks';

export function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20 lg:pt-0">
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-12 items-center">
          {/* Left Side - Text Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-block mb-8">
              <span className="px-4 py-2 bg-purple-500/20 text-purple-300 rounded-full text-sm font-semibold border border-purple-500/30">
                {t('home.subtitle')}
              </span>
            </div>

            {/* Main Title */}
            <Typography.H1 className="mb-6 text-5xl md:text-7xl font-black leading-tight">
              <span className="bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text text-transparent">
                {t('home.title')}
              </span>
            </Typography.H1>

            {/* Tagline */}
            <p className="text-xl md:text-2xl text-gray-300 mb-2">
              {t('home.tagline')}
            </p>

            {/* App Store Links */}
            <div className="flex flex-col md:flex-row items-center justify-center lg:justify-start gap-4 mb-8">
              <AppStoreLinks />
            </div>
          </div>

          {/* Right Side - Mobile Images Side by Side */}
          <div className="relative flex items-center justify-center lg:justify-end">
            {/* Glow effect behind phones */}
            <div className="absolute inset-0 bg-purple-500/20 blur-3xl rounded-full" />

            {/* Phone Images Container */}
            <div className="relative flex items-center gap-2">
              {/* Left Phone Frame */}
              <div className="relative transform hover:scale-105 transition-transform duration-300">
                {/* Phone frame */}
                <div className="relative bg-zinc-900 rounded-[2.5rem] p-2 shadow-2xl border-4 border-zinc-800">
                  {/* Screen */}
                  <div className="relative bg-black rounded-[2rem] overflow-hidden">
                    <img
                      src={MobileLeftSide}
                      alt="Killer Party - Salle d'attente"
                      className="w-full h-auto"
                    />
                  </div>
                </div>
              </div>

              {/* Connection line */}
              <div className="relative flex items-center">
                <div className="w-2 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 animate-pulse" />
                <div className="absolute left-1/2 -translate-x-1/2 w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
              </div>

              {/* Right Phone Frame */}
              <div className="relative transform hover:scale-105 transition-transform duration-300">
                {/* Phone frame */}
                <div className="relative bg-zinc-900 rounded-[2.5rem] p-2 shadow-2xl border-4 border-zinc-800">
                  {/* Screen */}
                  <div className="relative bg-black rounded-[2rem] overflow-hidden">
                    <img
                      src={MobileRightSide}
                      alt="Killer Party - En jeu"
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
