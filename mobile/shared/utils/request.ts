import AsyncStorage from '@react-native-async-storage/async-storage';

import { ERROR_MESSAGES } from '../constants/errors';

import { RequestError } from './errors';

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
