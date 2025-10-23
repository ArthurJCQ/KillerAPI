import { Typography } from '@/components/Typography';
import { useTranslation } from '@/translations';

import { AppStoreLinks } from './AppStoreLinks';

export function DownloadCTA() {
  const { t } = useTranslation();

  return (
    <section className="relative py-20 px-6 overflow-hidden">
      {/* Decorative separator */}
      <div className="max-w-4xl mx-auto mb-20">
        <div className="relative flex items-center justify-center">
          {/* Left line */}
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-zinc-800 to-zinc-800" />

          {/* Center decoration */}
          <div className="px-6">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
              <div className="w-3 h-3 rounded-full bg-purple-400" />
              <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
            </div>
          </div>

          {/* Right line */}
          <div className="flex-1 h-px bg-gradient-to-l from-transparent via-zinc-800 to-zinc-800" />
        </div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Main content */}
        <div className="bg-zinc-900/50 backdrop-blur-sm rounded-3xl p-12 border border-zinc-800 shadow-2xl">
          <div className="mb-8">
            <Typography.H2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text text-transparent">
              {t('home.download.title')}
            </Typography.H2>
            <p className="text-gray-300 text-lg">
              {t('home.download.subtitle')}
            </p>
          </div>

          {/* App Store Links */}
          <div className="mb-8">
            <AppStoreLinks />
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-zinc-800">
            <div>
              <p className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                1000+
              </p>
              <p className="text-gray-400 text-sm">
                {t('home.download.stats.parties')}
              </p>
            </div>
            <div>
              <p className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                5000+
              </p>
              <p className="text-gray-400 text-sm">
                {t('home.download.stats.players')}
              </p>
            </div>
            <div>
              <p className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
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
