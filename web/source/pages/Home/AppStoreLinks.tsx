import AppleStore from '@/assets/images/apple-store.svg?react';
import GooglePlayStore from '@/assets/images/google-play-store.png';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/Tooltip';
import { useTranslation } from '@/translations';

const APPLE_STORE_URL =
  'https://apps.apple.com/fr/app/killerparty/id6468843961';

export function AppStoreLinks() {
  const { t } = useTranslation();

  return (
    <div className="flex items-center">
      <a
        href={APPLE_STORE_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Download on the Apple Store"
      >
        <AppleStore />
      </a>

      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <img
              src={GooglePlayStore}
              alt="Download on the Google Play Store"
              className="h-20"
            />
          </TooltipTrigger>
          <TooltipContent>
            <span>{t('home.android.app.coming.soon')}</span>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  );
}
