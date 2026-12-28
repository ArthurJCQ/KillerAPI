import { Stack } from 'expo-router';

import { FADE_SCREEN_OPTIONS } from '@/constants/navigation';
import { usePreventBackAndroid } from '@/shared/hooks/use-back-handler';
import { useRoomEvents } from '@/shared/hooks/use-room-events';
import { useRoomNotifications } from '@/shared/hooks/use-room-notifications';
import { useRoomRedirect } from '@/shared/hooks/use-room-redirect';

export default function RoomLayout() {
  useRoomRedirect();
  useRoomEvents();
  useRoomNotifications();
  usePreventBackAndroid();

  return <Stack screenOptions={FADE_SCREEN_OPTIONS} />;
}
