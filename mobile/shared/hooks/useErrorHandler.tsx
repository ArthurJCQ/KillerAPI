import { useTranslation } from '@miskoune/translate';
import { Alert } from 'react-native';

export function useErrorHandler() {
  const { t } = useTranslation();

  const handleError = (error: unknown) => {
    if (error instanceof Error) {
      return Alert.alert(t('errors.error_title'), error.message);
    }

    return Alert.alert(t('errors.error_title'), t('errors.error_occurred'));
  };

  return { handleError };
}
