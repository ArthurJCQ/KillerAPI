import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { View, StyleSheet, ScrollView, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AVATARS } from '@/constants/avatars';
import { COLORS } from '@/constants/theme';
import {
  usePlayerStore,
  selectPlayer,
} from '@/features/onboarding/store/player';
import { m } from '@/paraglide/messages';
import { Button } from '@/shared/components/button';
import { Header } from '@/shared/components/header';
import { ProgressIndicator } from '@/shared/components/progress-indicator';
import { trackEvent } from '@/utils/analytics';

export function ProfileReady() {
  const player = usePlayerStore(selectPlayer);
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const playerAvatar = AVATARS.find((avatar) => avatar.id === player?.avatar);
  return (
    <View style={styles.content}>
      <ScrollView
        contentContainerStyle={styles.scrollViewContent}
        showsVerticalScrollIndicator={false}
      >
        <Header title={m.onboarding_profile_ready_title()} />
        <ProgressIndicator currentStep={2} totalSteps={3} />
        <View style={styles.view}>
          <View style={styles.playerInfoContainer}>
            {playerAvatar && (
              <Image source={playerAvatar.source} style={styles.avatar} />
            )}
            <Text style={styles.playerName}>{player?.name}</Text>
            <Text style={styles.playerSubtitle}>
              {m.onboarding_profile_ready_subtitle()}
            </Text>
          </View>
        </View>

        <View style={[styles.buttonContainer, { marginBottom: insets.bottom }]}>
          <Button
            color="primary"
            onPress={() => {
              trackEvent.track('Profile Ready Confirmed');
              router.push('/');
            }}
            text={m.onboarding_profile_ready_action()}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    backgroundColor: COLORS.primaryBackgroundColor,
  },
  view: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  scrollViewContent: {
    flexGrow: 1,
  },
  buttonContainer: {
    padding: 20,
    paddingBottom: 10,
    gap: 15,
  },
  avatar: {
    width: 300,
    height: 300,
    borderRadius: 50,
  },
  playerInfoContainer: {
    alignItems: 'center',
    padding: 20,
    borderRadius: 20,
  },
  playerName: {
    fontSize: 24,
    color: COLORS.textPrimaryColor,
    marginBottom: 8,
  },
  playerSubtitle: {
    fontSize: 16,
    color: COLORS.textSecondaryColor,
  },
});
