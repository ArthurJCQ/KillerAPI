import { setupTranslate, type TranslationKeys } from '@miskoune/translate';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLocales } from 'expo-localization';

import english from '@/locales/en.json';
import french from '@/locales/fr.json';

const resources = {
  fr: { translation: french },
  en: { translation: english },
};

export type TranslationKey = TranslationKeys<typeof resources>;

export const LOCALE_STORAGE_KEY = 'locale';
const DEFAULT_LOCALE = 'fr';

export async function init18n() {
  const [userLocale] = getLocales();

  const storedLocale = await AsyncStorage.getItem(LOCALE_STORAGE_KEY);

  return setupTranslate({
    locale: storedLocale ?? userLocale?.languageCode ?? DEFAULT_LOCALE,
    resources,
  });
}
