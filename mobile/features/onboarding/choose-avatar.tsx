import { impactAsync, ImpactFeedbackStyle } from 'expo-haptics';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { View, ScrollView, Pressable, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AVATARS } from '@/constants/avatars';
import { useTranslation } from '@/locales/translate';
import { Button } from '@/shared/components/button';
import { Header } from '@/shared/components/header';
import { ProgressIndicator } from '@/shared/components/progress-indicator';
import { trackEvent } from '@/utils/analytics';

import { styles } from './choose-avatar.styles';
import {
  selectPlayer,
  selectUpdatePlayer,
  usePlayerStore,
} from './store/player';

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

  const nextButtonStyle = { marginBottom: insets.bottom };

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
          customStyle={nextButtonStyle}
        />
      </View>
    </View>
  );
}
