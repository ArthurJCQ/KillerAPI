import { m } from '@/paraglide/messages';

export const ERROR_MESSAGES: Record<string, () => string> = {
  SERVER_ERROR: m.errors_server_error,
  FORBIDDEN: m.errors_forbidden,
  ROOM_NOT_FOUND: m.errors_room_not_found,
  EXPIRED_TOKEN: m.errors_expired_token,
  INVALID_TOKEN: m.errors_invalid_token,
  TOKEN_NOT_FOUND: m.errors_no_token,
  PLAYER_NAME_TOO_SHORT_CONTENT: m.errors_player_name_too_short,
  MISSION_TOO_SHORT_CONTENT: m.errors_mission_too_short,
  CAN_NOT_MOVE_TO_IN_GAME: m.errors_cannot_start_game,
  ALREADY_EXIST: m.errors_player_name_exists,
  ROOM_ALREADY_IN_GAME: m.errors_game_already_started,
  CREATE_ROOM_UNAUTHORIZED: m.errors_not_authorized_to_create,
  MISSION_SWITCH_ALREADY_USED: m.errors_mission_already_switched,
  PLAYER_NAME_TOO_LONG_CONTENT: m.errors_player_name_too_long,
};
