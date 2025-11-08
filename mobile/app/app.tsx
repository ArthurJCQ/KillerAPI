import * as NavigationBar from 'expo-navigation-bar';
import { getExpoPushTokenAsync } from 'expo-notifications';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Platform, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS } from '@/constants/theme';
import { useDeepLinks } from '@/shared/hooks/useDeepLinking';
import { useGetSession } from '@/shared/hooks/useGetSession';
import { useUpdatePlayer } from '@/shared/hooks/useUpdatePlayer';
import { trackEvent } from '@/utils/analytics';

export default function App() {
  const insets = useSafeAreaInsets();
  const session = useGetSession();
  const updatePlayer = useUpdatePlayer();

  useDeepLinks();

  useEffect(() => {
    const initTracking = async () => {
      await trackEvent.init();
      trackEvent.setServerURL('https://api-eu.mixpanel.com');
      trackEvent.track('App Launched');
    };

    initTracking();
  }, []);

  useEffect(() => {
    if (Platform.OS === 'android') {
      NavigationBar.setVisibilityAsync('hidden');
    }

    if (session.data?.expoPushToken) {
      getExpoPushTokenAsync().then((token) => {
        if (token.data !== session.data.expoPushToken) {
          updatePlayer.mutate({
            id: session.data.id,
            expoPushToken: token.data,
          });
        }
      });
    }
  }, [session.data, updatePlayer]);

  return (
    <>
      <View
        style={{
          flex: 1,
          backgroundColor: COLORS.primaryBackgroundColor,
          paddingTop: insets.top,
        }}
      >
        <Stack
          screenOptions={{
            headerShown: false,
            animation: 'fade',
            animationDuration: 100,
            gestureEnabled: false,
          }}
        />
      </View>
      <StatusBar style="light" />
    </>
  );
}
