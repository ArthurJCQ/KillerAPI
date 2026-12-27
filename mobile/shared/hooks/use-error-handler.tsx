import { Alert } from 'react-native';

import { isTranslationKey } from '@/locales';
import { useTranslation } from '@/locales/translate';

export function useErrorHandler() {
  const { t } = useTranslation();

  const handleError = (error: unknown) => {
    if (error instanceof Error) {
      return Alert.alert(
        t('errors.error_title'),
        isTranslationKey(error.message) ? t(error.message) : error.message,
      );
    }

    return Alert.alert(t('errors.error_title'), t('errors.error_occurred'));
  };

  return { handleError };
}
