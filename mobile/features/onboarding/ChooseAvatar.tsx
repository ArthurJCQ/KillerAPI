import { useTranslation } from '@miskoune/translate';
import { impactAsync, ImpactFeedbackStyle } from 'expo-haptics';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import {
  View,
  StyleSheet,
  ScrollView,
  Pressable,
  Text,
  Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AVATARS } from '@/constants/avatars';
import { COLORS } from '@/constants/theme';
import { Button } from '@/shared/components/Button';
import { Header } from '@/shared/components/Header';
import { ProgressIndicator } from '@/shared/components/ProgressIndicator';
import { trackEvent } from '@/utils/analytics';

import {
  selectPlayer,
  selectUpdatePlayer,
  usePlayerStore,
} from './store/player';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Calculate grid dimensions
const PADDING = 20;
const GAP = 10;
const COLUMNS = 3;
const AVATAR_WIDTH =
  (SCREEN_WIDTH - PADDING * 2 - GAP * (COLUMNS - 1)) / COLUMNS;

export function ChooseAvatar() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const player = usePlayerStore(selectPlayer);
  const updatePlayer = usePlayerStore(selectUpdatePlayer);
  const { t } = useTranslation();

  const handleUpdateAvatar = (avatarId: string) => {
    impactAsync(ImpactFeedbackStyle.Light);
    updatePlayer({ avatar: avatarId });
  };

  const handleContinue = () => {
    trackEvent.track('Onboarding Avatar Selected', { avatar: player?.avatar });
    router.push('/onboarding/choose-pseudo');
  };

  return (
    <View style={styles.content}>
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <Header title={t('onboarding.choose_avatar.title')} showBackButton />
        <ProgressIndicator currentStep={0} totalSteps={3} />
        <View style={styles.view}>
          <View style={styles.avatarGrid}>
            {AVATARS.map((avatar) => (
              <Pressable
                key={avatar.id}
                onPress={() => handleUpdateAvatar(avatar.id)}
                style={[
                  styles.avatarCard,
                  player?.avatar === avatar.id && styles.avatarCardSelected,
                ]}
              >
                <View style={styles.avatarImageContainer}>
                  <Image source={avatar.source} style={styles.avatar} />
                </View>
                <Text
                  style={[
                    styles.avatarName,
                    player?.avatar === avatar.id && styles.avatarNameSelected,
                  ]}
                >
                  {avatar.name}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
      <View style={styles.buttonContainer}>
        <Button
          color="primary"
          onPress={handleContinue}
          text={t('onboarding.choose_avatar.next')}
          customStyle={{ marginBottom: insets.bottom }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    backgroundColor: COLORS.primaryBackgroundColor,
  },
  scrollViewContent: {
    flexGrow: 1,
  },
  view: {
    flex: 1,
    paddingHorizontal: PADDING,
    paddingVertical: 20,
    marginTop: -10,
  },
  avatarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: GAP,
    justifyContent: 'space-between',
  },
  avatarCard: {
    width: AVATAR_WIDTH,
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 10,
    padding: 5,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  avatarCardSelected: {
    borderColor: COLORS.greenColor,
    backgroundColor: COLORS.greenColor + '20',
  },
  avatarImageContainer: {
    width: AVATAR_WIDTH - 32,
    height: AVATAR_WIDTH - 32,
    borderRadius: 12,
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  avatarName: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimaryColor,
    textAlign: 'center',
  },
  avatarNameSelected: {
    color: COLORS.greenColor,
  },
  buttonContainer: {
    padding: PADDING,
    paddingBottom: 10,
    backgroundColor: COLORS.primaryBackgroundColor,
    gap: 12,
  },
});
