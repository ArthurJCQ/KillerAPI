import { focusManager } from '@tanstack/react-query';
import * as Notifications from 'expo-notifications';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { AppState } from 'react-native';

import { Providers } from '@/shared/utils/providers';
import { registerForPushNotificationsAsync } from '@/utils/notifications';
import { init18n } from '@/utils/translate';

import App from './app';

// Set the notification handler
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

init18n();

export default function RootLayout() {
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  useEffect(() => {
    registerForPushNotificationsAsync();

    // Listen to active focus and informs React Query to leverage window focus
    const appStateListener = AppState.addEventListener('change', (status) =>
      focusManager.setFocused(status === 'active'),
    );

    return () => {
      appStateListener.remove();
    };
  }, []);

  return (
    <Providers>
      <App />
    </Providers>
  );
}
