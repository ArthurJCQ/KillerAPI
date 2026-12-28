import AsyncStorage from '@react-native-async-storage/async-storage';

import { REFRESH_TOKEN_ENDPOINT } from '../../constants/endpoints';

const TOKEN_KEY = 'token';
const REFRESH_TOKEN_KEY = 'refreshToken';

interface Tokens {
  accessToken: string;
  refreshToken: string;
}

export const tokenManager = {
  getAccessToken: async (): Promise<string | null> => {
    return AsyncStorage.getItem(TOKEN_KEY);
  },

  getRefreshToken: async (): Promise<string | null> => {
    return AsyncStorage.getItem(REFRESH_TOKEN_KEY);
  },

  setTokens: async ({ accessToken, refreshToken }: Tokens): Promise<void> => {
    await AsyncStorage.setItem(TOKEN_KEY, accessToken);
    await AsyncStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  },

  setAccessToken: async (accessToken: string): Promise<void> => {
    await AsyncStorage.setItem(TOKEN_KEY, accessToken);
  },

  clearTokens: async (): Promise<void> => {
    await AsyncStorage.multiRemove([TOKEN_KEY, REFRESH_TOKEN_KEY]);
  },

  hasTokens: async (): Promise<boolean> => {
    const token = await AsyncStorage.getItem(TOKEN_KEY);

    return Boolean(token);
  },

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

    await tokenManager.setTokens({ accessToken: token, refreshToken });

    return token;
  },
};
