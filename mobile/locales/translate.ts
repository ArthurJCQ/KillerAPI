import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';

export { useTranslation } from 'react-i18next';

type NestedStringRecord = string | { [key: string]: NestedStringRecord };

export type ResourcesConstraint = Record<
  string,
  Record<string, NestedStringRecord>
>;

type ExtractTranslationKeys<T> =
  T extends Record<string, unknown>
    ? {
        [K in keyof T & string]: T[K] extends string
          ? K
          : T[K] extends Record<string, unknown>
            ? K extends string
              ? `${K}.${ExtractTranslationKeys<T[K]>}`
              : never
            : never;
      }[keyof T & string]
    : never;

type ExtractFromTranslationNamespace<T> =
  T extends Record<string, unknown>
    ? {
        [K in keyof T & string]: T[K] extends Record<string, unknown>
          ? K extends 'translation'
            ? ExtractTranslationKeys<T[K]>
            : K extends string
              ? `${K}.${ExtractTranslationKeys<T[K]>}`
              : never
          : never;
      }[keyof T & string]
    : never;

export type TranslationKeys<T> = ExtractFromTranslationNamespace<T[keyof T]>;

interface SetupTranslateParams<T extends ResourcesConstraint> {
  locale: string;
  resources: T;
}

export function setupTranslate<T extends ResourcesConstraint>({
  locale,
  resources,
}: SetupTranslateParams<T>) {
  i18next.use(initReactI18next).init({
    lng: locale,
    returnNull: false,
    resources,
    interpolation: { escapeValue: false },
  });
}
