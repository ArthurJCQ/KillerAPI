import AsyncStorage from '@react-native-async-storage/async-storage';

import { ERROR_MESSAGES } from '../constants/errors';
import { REFRESH_TOKEN_ENDPOINT } from '../constants/endpoints';

import { RequestError } from './errors';
import { tokenManager } from './tokenManager';

interface RequestParams {
  url: string;
  method: string;
  requestInit?: RequestInit;
  isRetry?: boolean; // Flag to prevent infinite retry loops
}

/**
 * Refresh the access token using the refresh token
 */
async function refreshAccessToken(): Promise<string> {
  const refreshToken = await tokenManager.getRefreshToken();

  if (!refreshToken) {
    throw new Error('No refresh token available');
  }

  const response = await fetch(REFRESH_TOKEN_ENDPOINT, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    body: JSON.stringify({ refreshToken }),
  });

  if (!response.ok) {
    throw new Error('Failed to refresh token');
  }

  const result = await response.json();

  if (!result.token) {
    throw new Error('No token in refresh response');
  }

  // Store the new access token
  await tokenManager.setAccessToken(result.token);

  return result.token;
}

export async function request<T>({
  url,
  method,
  requestInit,
  isRetry = false,
}: RequestParams): Promise<T> {
  const token = await tokenManager.getAccessToken();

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
    // If EXPIRED_TOKEN and not a retry, attempt to refresh the token
    if (result.message === 'EXPIRED_TOKEN' && !isRetry) {
      try {
        // Try to refresh the access token
        await refreshAccessToken();

        // Retry the original request with the new token
        return request<T>({
          url,
          method,
          requestInit,
          isRetry: true, // Prevent infinite loops
        });
      } catch (refreshError) {
        // Refresh failed, clear all tokens and logout
        await tokenManager.clearTokens();

        throw new RequestError({
          message:
            ERROR_MESSAGES.EXPIRED_TOKEN || 'Votre session a expiré.',
          errorCode: 'EXPIRED_TOKEN',
        });
      }
    }

    // For INVALID_TOKEN, TOKEN_NOT_FOUND, or failed refresh, clear tokens
    await tokenManager.clearTokens();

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
