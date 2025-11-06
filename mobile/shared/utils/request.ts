import { getErrorMessage } from '../../constants/errors';

import { RequestError } from './errors';
import { tokenManager } from './tokenManager';

interface RequestParams {
  url: string;
  method: string;
  requestInit?: RequestInit;
  isRetry?: boolean; // Flag to prevent infinite retry loops
  newToken?: string | null;
}

export async function request<T>({
  url,
  method,
  requestInit,
  isRetry = false,
  newToken = null,
}: RequestParams): Promise<T> {
  const token = newToken ?? (await tokenManager.getAccessToken());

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

  if (response.status === 401) {
    if (result.message === 'EXPIRED_TOKEN' && !isRetry) {
      try {
        const newToken = await tokenManager.refreshAccessToken();

        return request<T>({
          url,
          method,
          requestInit,
          isRetry: true,
          newToken,
        });
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error(
          `Refresh access token failed with error : ${String(err)}`,
        );

        await tokenManager.clearTokens();

        throw new RequestError({
          message:
            getErrorMessage('EXPIRED_TOKEN') || 'Votre session a expiré.',
          errorCode: 'EXPIRED_TOKEN',
        });
      }
    }

    await tokenManager.clearTokens();

    const errorMessage =
      getErrorMessage(result.message) || 'Une erreur est survenue.';

    throw new RequestError({
      message: errorMessage,
      errorCode: result.message,
    });
  }

  if (response.status >= 400) {
    const ERROR_KEY = result?.violations?.at(0)?.template ?? result?.detail;
    const ERROR_MESSAGE =
      getErrorMessage(ERROR_KEY) || 'Une erreur est survenue.';

    throw new RequestError({ message: ERROR_MESSAGE, errorCode: ERROR_KEY });
  }

  return result;
}
