import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLocales } from 'expo-localization';

export const LOCALE_STORAGE_KEY = 'locale';

const FRENCH_LOCALE = 'fr';
const ENGLISH_LOCALE = 'en';

const AVAILABLE_LOCALES = [FRENCH_LOCALE, ENGLISH_LOCALE];

export async function getUserLocale() {
  const [userLocale] = getLocales();

  const storedLocale = await AsyncStorage.getItem(LOCALE_STORAGE_KEY);

  if (storedLocale) {
    return storedLocale;
  }

  if (
    userLocale?.languageCode &&
    AVAILABLE_LOCALES.includes(userLocale.languageCode)
  ) {
    return userLocale?.languageCode;
  }

  return storedLocale ?? ENGLISH_LOCALE;
}
