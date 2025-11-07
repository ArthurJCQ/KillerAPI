import { type TranslationKey } from '@/locales';

declare module 'i18next' {
  interface CustomTypeOptions {
    returnNull: false;
    resources: {
      translation: Record<TranslationKey, string>;
    };
  }

  interface TFunction {
    (key: TranslationKey, options?: Record<string, unknown>): string;
  }
}
