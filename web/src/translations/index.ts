import english from '@/translations/locales/en-US.json';
import french from '@/translations/locales/fr-FR.json';

import { setupTranslate, type TranslationKeys } from './translate';

const resources = {
  'fr-FR': { translation: french },
  'en-US': { translation: english },
};

export function init18n() {
  return setupTranslate({
    locale: localStorage.getItem('locale') || 'fr-FR',
    resources,
  });
}

export type TranslationKey = TranslationKeys<typeof resources>;
export type Translation = Record<TranslationKey, string>;
