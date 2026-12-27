import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLocales } from 'expo-localization';
import { create } from 'zustand';

import {
  baseLocale,
  isLocale,
  type Locale,
  setLocale,
} from '@/paraglide/runtime';

const LOCALE_STORAGE_KEY = 'locale';

interface LocaleStore {
  locale: Locale | null;
}

export const useLocaleStore = create<LocaleStore>(() => ({ locale: null }));

export function selectLocale(state: LocaleStore) {
  return state.locale;
}

function applyLocale(locale: Locale) {
  setLocale(locale, { reload: false });
  useLocaleStore.setState({ locale });
}

async function getUserLocale() {
  const storedLocale = await AsyncStorage.getItem(LOCALE_STORAGE_KEY);

  if (isLocale(storedLocale)) {
    return storedLocale;
  }

  const [deviceLocale] = getLocales();

  if (isLocale(deviceLocale?.languageCode)) {
    return deviceLocale.languageCode;
  }

  return baseLocale;
}

export async function initLocale() {
  applyLocale(await getUserLocale());
}

export async function changeLocale(locale: Locale) {
  applyLocale(locale);
  await AsyncStorage.setItem(LOCALE_STORAGE_KEY, locale);
}
