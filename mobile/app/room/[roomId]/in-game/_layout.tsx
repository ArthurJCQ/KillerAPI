import { Stack } from 'expo-router';

export default function InGameLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          headerShown: false,
          animation: 'fade',
          animationDuration: 100,
          gestureEnabled: false,
        }}
      />
      <Stack.Screen
        name="settings"
        options={{
          headerShown: false,
          animation: 'fade',
          animationDuration: 100,
          gestureEnabled: false,
        }}
      />
      <Stack.Screen
        name="points-explanation"
        options={{
          presentation: 'modal',
          animation: 'slide_from_bottom',
          gestureEnabled: true,
          gestureDirection: 'vertical',
        }}
      />
    </Stack>
  );
}
