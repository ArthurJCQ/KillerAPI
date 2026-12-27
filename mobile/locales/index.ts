import i18next from 'i18next';

import { getUserLocale } from '@/utils/translate';

import english from './en.json';
import french from './fr.json';
import { setupTranslate, type TranslationKeys } from './translate';

export type TranslationKey = TranslationKeys<typeof resources>;

const resources = {
  fr: { translation: french },
  en: { translation: english },
};

export async function init18n() {
  const locale = await getUserLocale();

  return setupTranslate({ locale, resources });
}

export function isTranslationKey(key: string): key is TranslationKey {
  return i18next.exists(key);
}
