import AsyncStorage from '@react-native-async-storage/async-storage';

import { RequestError } from './errors';

// French error messages mapping
const ERROR_MESSAGES: Record<string, string> = {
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
};

interface RequestParams {
  url: string;
  method: string;
  requestInit?: RequestInit;
}

export async function request<T>({
  url,
  method,
  requestInit,
}: RequestParams): Promise<T> {
  const token = await AsyncStorage.getItem('token');

  const response = await fetch(url, {
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    credentials: 'include',
    method,
    ...requestInit,
  });

  if (response.status === 204) {
    return undefined as T;
  }

  const result = await response.json();

  if (
    response.status === 401 &&
    ['INVALID_TOKEN', 'EXPIRED_TOKEN', 'TOKEN_NOT_FOUND'].includes(
      result.message,
    )
  ) {
    await AsyncStorage.removeItem('token');

    const errorMessage =
      ERROR_MESSAGES[result.message] || 'Une erreur est survenue.';

    throw new RequestError({
      message: errorMessage,
      errorCode: result.message,
    });
  }

  if (response.status >= 400) {
    const ERROR_KEY = result?.violations?.at(0)?.template ?? result?.detail;
    const ERROR_MESSAGE =
      ERROR_MESSAGES[ERROR_KEY] || 'Une erreur est survenue.';

    throw new RequestError({ message: ERROR_MESSAGE, errorCode: ERROR_KEY });
  }

  return result;
}
