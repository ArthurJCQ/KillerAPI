import { useTranslation } from '@miskoune/translate';

import { H2 } from '@/components/Typography';

import { AppStoreLinks } from './AppStoreLinks';

export function DownloadCTA() {
  const { t } = useTranslation();

  return (
    <section className="relative py-20 px-6 overflow-hidden">
      {/* Decorative separator */}
      <div className="max-w-4xl mx-auto mb-20">
        <div className="relative flex items-center justify-center">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-zinc-800 to-zinc-800" />
          <div className="px-6">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-blood animate-pulse" />
              <div className="w-3 h-3 rounded-full bg-blood-light" />
              <div className="w-2 h-2 rounded-full bg-blood animate-pulse" />
            </div>
          </div>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent via-zinc-800 to-zinc-800" />
        </div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Main content */}
        <div className="relative bg-zinc-900/50 backdrop-blur-sm rounded-3xl p-12 border border-zinc-800 shadow-2xl overflow-hidden">
          {/* Top glow */}
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-blood/20 blur-3xl rounded-full pointer-events-none" />

          <div className="relative mb-8">
            <H2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-white via-red-100 to-white bg-clip-text text-transparent">
              {t('home.download.title')}
            </H2>
            <p className="text-gray-300 text-lg">
              {t('home.download.subtitle')}
            </p>
          </div>

          {/* App Store Links */}
          <div className="relative mb-8">
            <AppStoreLinks />
          </div>

          {/* Stats */}
          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-zinc-800">
            <div>
              <p className="text-3xl font-bold bg-gradient-to-r from-blood-light to-red-300 bg-clip-text text-transparent mb-2">
                1000+
              </p>
              <p className="text-gray-400 text-sm">
                {t('home.download.stats.parties')}
              </p>
            </div>
            <div>
              <p className="text-3xl font-bold bg-gradient-to-r from-blood-light to-red-300 bg-clip-text text-transparent mb-2">
                5000+
              </p>
              <p className="text-gray-400 text-sm">
                {t('home.download.stats.players')}
              </p>
            </div>
            <div>
              <p className="text-3xl font-bold bg-gradient-to-r from-blood-light to-red-300 bg-clip-text text-transparent mb-2">
                5⭐
              </p>
              <p className="text-gray-400 text-sm">
                {t('home.download.stats.rating')}
              </p>
            </div>
          </div>
        </div>

        {/* Trust indicators */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-gray-500 text-sm">
          <div className="flex items-center gap-2">
            <span>🔒</span>
            <span>{t('home.download.trust.secure')}</span>
          </div>
          <div className="flex items-center gap-2">
            <span>🆓</span>
            <span>{t('home.download.trust.free')}</span>
          </div>
          <div className="flex items-center gap-2">
            <span>📱</span>
            <span>{t('home.download.trust.available')}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
