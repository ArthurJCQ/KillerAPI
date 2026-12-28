import { focusManager } from '@tanstack/react-query';
import * as Notifications from 'expo-notifications';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { AppState } from 'react-native';

import { Providers } from '@/shared/utils/providers';
import { initLocale, selectLocale, useLocaleStore } from '@/utils/locale';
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

initLocale();

export default function RootLayout() {
  const locale = useLocaleStore(selectLocale);

  useEffect(() => {
    if (locale) {
      SplashScreen.hideAsync();
    }
  }, [locale]);

  useEffect(() => {
    registerForPushNotificationsAsync();

    const appStateListener = AppState.addEventListener('change', (status) =>
      focusManager.setFocused(status === 'active'),
    );

    return () => {
      appStateListener.remove();
    };
  }, []);

  if (!locale) {
    return null;
  }

  return (
    <Providers>
      <App key={locale} />
    </Providers>
  );
}
