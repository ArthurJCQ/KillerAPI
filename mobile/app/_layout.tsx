import { focusManager } from '@tanstack/react-query';
import * as Notifications from 'expo-notifications';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { AppState } from 'react-native';

import { init18n } from '@/locales';
import { Providers } from '@/shared/utils/providers';
import { registerForPushNotificationsAsync } from '@/utils/notifications';

import App from './app';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

SplashScreen.preventAutoHideAsync();

init18n();

export default function RootLayout() {
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  useEffect(() => {
    registerForPushNotificationsAsync();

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
