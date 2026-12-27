import { COLORS } from '@/constants/theme';
import { m } from '@/paraglide/messages';
import { type PlayerStatus } from '@/shared/types/player';

export const STATUS_TEXTS: Partial<Record<PlayerStatus, () => string>> = {
  ALIVE: m.ended_room_status_alive,
  KILLED: m.ended_room_status_killed,
  SPECTATING: m.ended_room_status_spectator,
};

export const STATUS_COLORS: Record<PlayerStatus, string> = {
  ALIVE: COLORS.buttonPrimaryColor,
  DYING: COLORS.textSecondaryColor,
  KILLED: COLORS.errorColor,
  SPECTATING: COLORS.textSecondaryColor,
};
