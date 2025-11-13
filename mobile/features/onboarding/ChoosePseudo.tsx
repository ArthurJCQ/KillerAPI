import { useTranslation } from '@miskoune/translate';
import * as Notifications from 'expo-notifications';
import { useRouter } from 'expo-router';
import { createRef } from 'react';
import {
  View,
  type TextInput,
  TouchableWithoutFeedback,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS } from '@/constants/theme';
import { Avatar } from '@/shared/components/Avatar';
import { Button } from '@/shared/components/Button';
import { Header } from '@/shared/components/Header';
import { Input } from '@/shared/components/Input';
import { ProgressIndicator } from '@/shared/components/ProgressIndicator';
import { useErrorHandler } from '@/shared/hooks/useErrorHandler';
import { trackEvent } from '@/utils/analytics';

import { useCreatePlayer } from './hooks/useCreatePlayer';
import {
  usePlayerStore,
  selectPlayer,
  selectUpdatePlayer,
} from './store/player';

export function ChoosePseudo() {
  const player = usePlayerStore(selectPlayer);
  const updatePlayer = usePlayerStore(selectUpdatePlayer);
  const inputRef = createRef<TextInput>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const createPlayer = useCreatePlayer();
  const { handleError } = useErrorHandler();
  const { t } = useTranslation();

  const handleContinue = () => {
    trackEvent.track('Onboarding Pseudo Selected', { pseudo: player?.name });
    updatePlayer({ name: '' });
    router.push('/onboarding/profile-ready');
  };

  const handleCreatePlayer = async () => {
    const token = await Notifications.getExpoPushTokenAsync();

    if (!player?.name || !player?.avatar) return;

    createPlayer.mutate(
      { name: player.name, avatar: player.avatar, expoPushToken: token.data },
      { onSuccess: handleContinue, onError: handleError },
    );
  };

  return (
    <View style={[styles.content]}>
      <ScrollView contentContainerStyle={[styles.scrollViewContent]}>
        <Header title={t('onboarding.choose_pseudo.title')} showBackButton />
        <ProgressIndicator currentStep={1} totalSteps={3} />
        <TouchableWithoutFeedback onPress={() => inputRef.current?.blur()}>
          <View style={[styles.view]}>
            <Avatar
              style={styles.avatar}
              avatarId={player?.avatar ?? ''}
              size={220}
            />
            <Input
              testID="username-input"
              label={t('onboarding.choose_pseudo.label')}
              value={player?.name ?? ''}
              setValue={(name) => updatePlayer({ name })}
              autoFocus={false}
            />
          </View>
        </TouchableWithoutFeedback>
      </ScrollView>

      <View style={[styles.buttonContainer]}>
        <Button
          disabled={!player?.name || createPlayer.isPending}
          color="primary"
          onPress={handleCreatePlayer}
          text={t('onboarding.choose_pseudo.next')}
          customStyle={{ marginBottom: insets.bottom }}
          isLoading={createPlayer.isPending}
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
  view: {
    display: 'flex',
    flex: 1,
    paddingHorizontal: 20,
  },
  scrollViewContent: {
    flexGrow: 1,
  },
  buttonContainer: {
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  avatar: {
    marginBottom: 20,
    alignSelf: 'center',
    backgroundColor: 'transparent',
  },
});
