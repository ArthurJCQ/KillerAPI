import { Alert } from 'react-native';

import { m } from '@/paraglide/messages';

export function useErrorHandler() {
  const handleError = (error: unknown) => {
    if (error instanceof Error) {
      return Alert.alert(m.errors_error_title(), error.message);
    }

    return Alert.alert(m.errors_error_title(), m.errors_error_occurred());
  };

  return { handleError };
}
