import { type TranslationKey } from '@/locales';

export const ERROR_MESSAGES: Record<string, TranslationKey> = {
  SERVER_ERROR: 'errors.server_error',
  FORBIDDEN: 'errors.forbidden',
  ROOM_NOT_FOUND: 'errors.room_not_found',
  EXPIRED_TOKEN: 'errors.expired_token',
  INVALID_TOKEN: 'errors.invalid_token',
  TOKEN_NOT_FOUND: 'errors.no_token',
  PLAYER_NAME_TOO_SHORT_CONTENT: 'errors.player_name_too_short',
  MISSION_TOO_SHORT_CONTENT: 'errors.mission_too_short',
  CAN_NOT_MOVE_TO_IN_GAME: 'errors.cannot_start_game',
  ALREADY_EXIST: 'errors.player_name_exists',
  ROOM_ALREADY_IN_GAME: 'errors.game_already_started',
  CREATE_ROOM_UNAUTHORIZED: 'errors.not_authorized_to_create',
  MISSION_SWITCH_ALREADY_USED: 'errors.mission_already_switched',
  PLAYER_NAME_TOO_LONG_CONTENT: 'errors.player_name_too_long',
};
