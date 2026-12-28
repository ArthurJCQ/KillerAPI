import { FAKE_NAMES } from './constants';

export function generateFakeName(playerId: string): string {
  const hash = playerId.split('').reduce((acc, char) => {
    return char.charCodeAt(0) + ((acc << 5) - acc);
  }, 0);

  return FAKE_NAMES[Math.abs(hash % FAKE_NAMES.length)];
}
