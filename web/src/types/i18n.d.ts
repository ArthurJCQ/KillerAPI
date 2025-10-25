import { type Translation, type TranslationKey } from '@/translations';

declare module 'i18next' {
  interface CustomTypeOptions {
    returnNull: false;
    resources: {
      translation: Translation;
    };
  }

  interface TFunction {
    (key: TranslationKey, options?: Record<string, unknown>): string;
  }
}
