import { Typography } from '@/components/Typography';
import { useTranslation } from '@/translations';

import { AppStoreLinks } from './AppStoreLinks';

export function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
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
        <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
          {t('home.tagline')}
        </p>

        {/* App Store Links */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-12">
          <AppStoreLinks />
        </div>
      </div>
    </section>
  );
}
