export const ERROR_MESSAGES: Record<string, string> = {
  SERVER_ERROR: 'Un problème est survenu lors du traitement de votre requête.',
  FORBIDDEN:
    "Vous n'avez pas les droits nécessaires pour effectuer cette action.",
  NOT_FOUND: "La partie que vous tentez de rejoindre n'existe pas.",
  EXPIRED_TOKEN: 'Votre session a expiré.',
  INVALID_TOKEN: 'La récupération de votre session a échoué.',
  TOKEN_NOT_FOUND: 'Vous ne pouvez pas accéder à cette page sans session.',
  PLAYER_NAME_TOO_SHORT_CONTENT: 'Votre nom de joueur est trop court.',
  MISSION_TOO_SHORT_CONTENT: 'Mission trop courte.',
  CAN_NOT_MOVE_TO_IN_GAME:
    'Vous ne pouvez pas lancer une nouvelle partie car les conditions ne sont pas remplis.',
  ALREADY_EXIST: 'Ce nom de joueur est déjà utilisé.',
  ROOM_ALREADY_IN_GAME: 'Cette partie est déjà en cours.',
  CREATE_ROOM_UNAUTHORIZED:
    "Vous ne pouvez pas créer une partie car vous n'êtes pas autorisé à le faire.",
  ROOM_NOT_FOUND: "La partie que vous tentez de rejoindre n'existe pas.",
  MISSION_SWITCH_ALREADY_USED:
    'Vous avez déjà changé de mission pour cette cible.',
  PLAYER_NAME_TOO_LONG_CONTENT: 'Votre pseudo est trop long.',
};
