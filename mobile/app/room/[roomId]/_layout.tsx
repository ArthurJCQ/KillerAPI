import { Stack } from 'expo-router';

import { usePreventBackAndroid } from '@/shared/hooks/useBackHandler';
import { useRoomEvents } from '@/shared/hooks/useRoomEvents';
import { useRoomNotifications } from '@/shared/hooks/useRoomNotifications';
import { useRoomRedirect } from '@/shared/hooks/useRoomRedirect';

export default function RoomLayout() {
  useRoomRedirect();
  useRoomEvents();
  useRoomNotifications();
  usePreventBackAndroid();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'fade',
        animationDuration: 100,
        gestureEnabled: false,
      }}
    />
  );
}
