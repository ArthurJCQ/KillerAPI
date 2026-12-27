import AppleStore from '@/assets/images/apple-store.svg?react';
import GooglePlay from '@/assets/images/google-play.svg?react';

const APPLE_STORE_URL =
  'https://apps.apple.com/fr/app/killerparty/id6468843961';
const GOOGLE_PLAY_URL =
  'https://play.google.com/store/apps/details?id=com.killerparty.mobile';

export function AppStoreLinks() {
  return (
    <div className="flex items-center gap-4 flex-wrap justify-center">
      <a
        href={APPLE_STORE_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Download on the App Store"
        className="transition-transform hover:scale-105"
      >
        <AppleStore className="h-14 w-auto" />
      </a>
      <a
        href={GOOGLE_PLAY_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Get it on Google Play"
        className="transition-transform hover:scale-105"
      >
        <GooglePlay className="h-14 w-auto" />
      </a>
    </div>
  );
}
