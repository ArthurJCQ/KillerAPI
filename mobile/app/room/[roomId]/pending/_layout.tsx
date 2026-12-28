import { Stack } from 'expo-router';

import {
  FADE_SCREEN_OPTIONS,
  HEADERLESS_SCREEN_OPTIONS,
  MODAL_SCREEN_OPTIONS,
} from '@/constants/navigation';

export default function PendingLayout() {
  return (
    <Stack screenOptions={HEADERLESS_SCREEN_OPTIONS}>
      <Stack.Screen name="index" options={FADE_SCREEN_OPTIONS} />
      <Stack.Screen name="missions" options={MODAL_SCREEN_OPTIONS} />
      <Stack.Screen name="settings" options={FADE_SCREEN_OPTIONS} />
      <Stack.Screen name="share-room-code" options={MODAL_SCREEN_OPTIONS} />
    </Stack>
  );
}
