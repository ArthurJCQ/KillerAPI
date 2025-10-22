import Lottie from 'lottie-react';

import HomeLottie from '@/assets/lotties/home.json';
import { Typography } from '@/components/Typography';
import { useTranslation } from '@/translations';

import { AppStoreLinks } from './AppStoreLinks';

export function Hero() {
  const { t } = useTranslation();

  return (
    <div className="flex items-center justify-between md:flex-row flex-col">
      <div>
        <div className="py-8 md:py-[30px]">
          <Typography.H1 className="mb-[20px] md:mb-[30px]">
            {t('home.title')}
          </Typography.H1>
          <p>{t('home.description')}</p>
        </div>

        <Lottie
          className="md:hidden max-w-[80vw] mx-auto"
          animationData={HomeLottie}
          style={{
            transform: 'scaleX(-1)',
          }}
        />

        <AppStoreLinks />
      </div>

      <Lottie
        className="hidden md:block max-w-[30rem]"
        animationData={HomeLottie}
        style={{
          transform: 'scaleX(-1)',
        }}
      />
    </div>
  );
}
