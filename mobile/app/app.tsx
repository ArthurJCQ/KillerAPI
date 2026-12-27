import * as NavigationBar from 'expo-navigation-bar';
import { getExpoPushTokenAsync } from 'expo-notifications';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FADE_SCREEN_OPTIONS } from '@/constants/navigation';
import { COLORS } from '@/constants/theme';
import { useDeepLinks } from '@/shared/hooks/use-deep-linking';
import { useGetSession } from '@/shared/hooks/use-get-session';
import { useUpdatePlayer } from '@/shared/hooks/use-update-player';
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
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <Stack screenOptions={FADE_SCREEN_OPTIONS} />
      </View>
      <StatusBar style="light" />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primaryBackgroundColor,
  },
});
