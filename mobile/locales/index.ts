import { setupTranslate, type TranslationKeys } from '@miskoune/translate';

import { getUserLocale } from '@/utils/translate';

import english from './en.json';
import french from './fr.json';

export type TranslationKey = TranslationKeys<typeof resources>;

const resources = {
  fr: { translation: french },
  en: { translation: english },
};

export async function init18n() {
  const locale = await getUserLocale();

  return setupTranslate({ locale, resources });
}
