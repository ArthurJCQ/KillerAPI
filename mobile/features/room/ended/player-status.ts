import { COLORS } from '@/constants/theme';
import { type TranslationKey } from '@/locales';
import { type PlayerStatus } from '@/shared/types/player';

export const STATUS_TEXT_KEYS: Partial<Record<PlayerStatus, TranslationKey>> = {
  ALIVE: 'ended_room.status.alive',
  KILLED: 'ended_room.status.killed',
  SPECTATING: 'ended_room.status.spectator',
};

export const STATUS_COLORS: Record<PlayerStatus, string> = {
  ALIVE: COLORS.buttonPrimaryColor,
  DYING: COLORS.textSecondaryColor,
  KILLED: COLORS.errorColor,
  SPECTATING: COLORS.textSecondaryColor,
};
