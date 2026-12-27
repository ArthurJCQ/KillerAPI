import { useQueryClient } from '@tanstack/react-query';
import {
  addNotificationReceivedListener,
  addNotificationResponseReceivedListener,
} from 'expo-notifications';
import { useEffect } from 'react';

export function useRoomNotifications() {
  const queryClient = useQueryClient();

  useEffect(() => {
    const clearSession = () => {
      queryClient.invalidateQueries({ queryKey: ['session'] });
    };

    const foregroundNotificationListener =
      addNotificationReceivedListener(clearSession);

    const backgroundNotificationListener =
      addNotificationResponseReceivedListener(clearSession);

    return () => {
      foregroundNotificationListener.remove();
      backgroundNotificationListener.remove();
    };
  }, [queryClient]);
}
