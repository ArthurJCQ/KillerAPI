import { useQueryClient } from '@tanstack/react-query';
import {
  addNotificationReceivedListener,
  addNotificationResponseReceivedListener,
} from 'expo-notifications';
import { useCallback, useEffect } from 'react';

export function useRoomNotifications() {
  const queryClient = useQueryClient();

  const clearSession = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: ['session'] });
  }, [queryClient]);

  useEffect(() => {
    const foregroundNotificationListener =
      addNotificationReceivedListener(clearSession);

    const backgroundNotificationListener =
      addNotificationResponseReceivedListener(clearSession);

    return () => {
      foregroundNotificationListener.remove();
      backgroundNotificationListener.remove();
    };
  }, [clearSession]);
}
