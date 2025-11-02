import AsyncStorage from '@react-native-async-storage/async-storage';

import { REFRESH_TOKEN_ENDPOINT } from '../../constants/endpoints';

const TOKEN_KEY = 'token';
const REFRESH_TOKEN_KEY = 'refreshToken';

interface Tokens {
  accessToken: string;
  refreshToken: string;
}

/**
 * Token Manager
 * Centralized utility for managing access and refresh tokens in AsyncStorage
 */
export const tokenManager = {
  /**
   * Get the current access token
   */
  getAccessToken: async (): Promise<string | null> => {
    return AsyncStorage.getItem(TOKEN_KEY);
  },

  /**
   * Get the current refresh token
   */
  getRefreshToken: async (): Promise<string | null> => {
    return AsyncStorage.getItem(REFRESH_TOKEN_KEY);
  },

  /**
   * Save both access and refresh tokens
   */
  setTokens: async ({ accessToken, refreshToken }: Tokens): Promise<void> => {
    await AsyncStorage.setItem(TOKEN_KEY, accessToken);
    await AsyncStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  },

  /**
   * Update only the access token (used after refresh)
   */
  setAccessToken: async (accessToken: string): Promise<void> => {
    await AsyncStorage.setItem(TOKEN_KEY, accessToken);
  },

  /**
   * Clear both tokens (used on logout or auth failure)
   */
  clearTokens: async (): Promise<void> => {
    await AsyncStorage.multiRemove([TOKEN_KEY, REFRESH_TOKEN_KEY]);
  },

  /**
   * Check if user has valid tokens
   */
  hasTokens: async (): Promise<boolean> => {
    const token = await AsyncStorage.getItem(TOKEN_KEY);

    return Boolean(token);
  },

  /**
   * Refresh the access token using the refresh token
   * @returns The new access token
   */
  refreshAccessToken: async (): Promise<string> => {
    const storedRefreshToken = await tokenManager.getRefreshToken();

    const response = await fetch(REFRESH_TOKEN_ENDPOINT, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify({ refreshToken: storedRefreshToken }),
    });

    if (!response.ok) {
      throw new Error('Failed to refresh token');
    }

    const { token, refreshToken } = await response.json();

    // Store the new access token
    await tokenManager.setTokens({ accessToken: token, refreshToken });

    return token;
  },
};
