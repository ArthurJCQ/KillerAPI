import { focusManager } from '@tanstack/react-query';
import * as Notifications from 'expo-notifications';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { AppState } from 'react-native';

import { Providers } from '@/shared/utils/providers';
import { setupIntl } from '@/translations';
import { registerForPushNotificationsAsync } from '@/utils/notifications';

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

// Setup the translations
setupIntl('fr-FR');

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
