import AsyncStorage from '@react-native-async-storage/async-storage';

const TOKEN_KEY = 'token';
const REFRESH_TOKEN_KEY = 'refreshToken';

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
  setTokens: async (
    accessToken: string,
    refreshToken?: string,
  ): Promise<void> => {
    await AsyncStorage.setItem(TOKEN_KEY, accessToken);
    if (refreshToken) {
      await AsyncStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
    }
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
    return !!token;
  },
};
