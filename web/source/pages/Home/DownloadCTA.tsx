import { Typography } from '@/components/Typography';
import { useTranslation } from '@/translations';

import { AppStoreLinks } from './AppStoreLinks';

export function DownloadCTA() {
  const { t } = useTranslation();

  return (
    <section className="relative py-20 px-6 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-pink-900/10 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-500 rounded-full opacity-10 blur-3xl" />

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
              <p className="text-gray-400 text-sm">Parties jouées</p>
            </div>
            <div>
              <p className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                5000+
              </p>
              <p className="text-gray-400 text-sm">Joueurs actifs</p>
            </div>
            <div>
              <p className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                4.8⭐
              </p>
              <p className="text-gray-400 text-sm">Note App Store</p>
            </div>
          </div>
        </div>

        {/* Trust indicators */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-gray-500 text-sm">
          <div className="flex items-center gap-2">
            <span>🔒</span>
            <span>Sécurisé et privé</span>
          </div>
          <div className="flex items-center gap-2">
            <span>🆓</span>
            <span>Gratuit à télécharger</span>
          </div>
          <div className="flex items-center gap-2">
            <span>📱</span>
            <span>Disponible sur iOS</span>
          </div>
        </div>
      </div>
    </section>
  );
}
