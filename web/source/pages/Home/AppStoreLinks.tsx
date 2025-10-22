import AppleStore from '@/assets/images/apple-store.svg?react';

const APPLE_STORE_URL =
  'https://apps.apple.com/fr/app/killerparty/id6468843961';

export function AppStoreLinks() {
  return (
    <div className="flex items-center gap-4 flex-wrap justify-center">
      <a
        href={APPLE_STORE_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Download on the Apple Store"
        className="transition-transform hover:scale-105"
      >
        <AppleStore />
      </a>
    </div>
  );
}
