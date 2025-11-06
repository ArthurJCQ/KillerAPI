import { useTranslation } from 'react-i18next';

export function getErrorMessage(key: string) {
  const { t } = useTranslation();

  return {
    SERVER_ERROR: t('errors.server_error'),
    FORBIDDEN: t('errors.forbidden'),
    ROOM_NOT_FOUND: t('errors.room_not_found'),
    EXPIRED_TOKEN: t('errors.expired_token'),
    INVALID_TOKEN: t('errors.invalid_token'),
    TOKEN_NOT_FOUND: t('errors.no_token'),
    PLAYER_NAME_TOO_SHORT_CONTENT: t('errors.player_name_too_short'),
    MISSION_TOO_SHORT_CONTENT: t('errors.mission_too_short'),
    CAN_NOT_MOVE_TO_IN_GAME: t('errors.cannot_start_game'),
    ALREADY_EXIST: t('errors.player_name_exists'),
    ROOM_ALREADY_IN_GAME: t('errors.game_already_started'),
    CREATE_ROOM_UNAUTHORIZED: t('errors.not_authorized_to_create'),
    MISSION_SWITCH_ALREADY_USED: t('errors.mission_already_switched'),
    PLAYER_NAME_TOO_LONG_CONTENT: t('errors.player_name_too_long'),
  }[key];
}
