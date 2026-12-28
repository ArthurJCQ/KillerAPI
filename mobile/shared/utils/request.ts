import { ERROR_MESSAGES } from '@/constants/errors';
import { m } from '@/paraglide/messages';

import { RequestError } from './errors';
import { tokenManager } from './token-manager';

interface RequestParams {
  url: string;
  method: string;
  requestInit?: RequestInit;
  isRetry?: boolean;
  newToken?: string | null;
}

function translateError(errorCode: string) {
  const translate = ERROR_MESSAGES[errorCode] ?? m.errors_server_error;

  return translate();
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
    // eslint-disable-next-line @typescript-eslint/consistent-type-assertions -- a 204 response has no body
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
          message: m.errors_expired_token(),
          errorCode: 'EXPIRED_TOKEN',
        });
      }
    }

    await tokenManager.clearTokens();

    const errorMessage = translateError(result.message);

    throw new RequestError({
      message: errorMessage,
      errorCode: result.message,
    });
  }

  if (response.status >= 400) {
    const ERROR_KEY = result?.violations?.at(0)?.template ?? result?.detail;
    const ERROR_MESSAGE = translateError(ERROR_KEY);

    throw new RequestError({ message: ERROR_MESSAGE, errorCode: ERROR_KEY });
  }

  return result;
}
