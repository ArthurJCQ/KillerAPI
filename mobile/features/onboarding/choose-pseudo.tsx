import * as Notifications from 'expo-notifications';
import { useRouter } from 'expo-router';
import { createRef } from 'react';
import {
  View,
  type TextInputInstance,
  TouchableWithoutFeedback,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS } from '@/constants/theme';
import { useTranslation } from '@/locales/translate';
import { Avatar } from '@/shared/components/avatar';
import { Button } from '@/shared/components/button';
import { Header } from '@/shared/components/header';
import { Input } from '@/shared/components/input';
import { ProgressIndicator } from '@/shared/components/progress-indicator';
import { useErrorHandler } from '@/shared/hooks/use-error-handler';
import { trackEvent } from '@/utils/analytics';

import { useCreateUser } from './hooks/use-create-user';
import {
  usePlayerStore,
  selectPlayer,
  selectUpdatePlayer,
} from './store/player';

export function ChoosePseudo() {
  const player = usePlayerStore(selectPlayer);
  const updatePlayer = usePlayerStore(selectUpdatePlayer);
  const inputRef = createRef<TextInputInstance>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const createUser = useCreateUser();
  const { handleError } = useErrorHandler();
  const { t } = useTranslation();

  const handleContinue = () => {
    trackEvent.track('Onboarding Pseudo Selected', { pseudo: player?.name });
    updatePlayer({ name: '' });
    router.push('/onboarding/profile-ready');
  };

  const handleCreateUser = async () => {
    const token = await Notifications.getExpoPushTokenAsync();

    if (!player?.name || !player?.avatar) {
      return;
    }

    createUser.mutate(
      { name: player.name, avatar: player.avatar, expoPushToken: token.data },
      { onSuccess: handleContinue, onError: handleError },
    );
  };

  const nextButtonStyle = { marginBottom: insets.bottom };

  return (
    <View style={[styles.content]}>
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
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
          disabled={!player?.name || createUser.isPending}
          color="primary"
          onPress={handleCreateUser}
          text={t('onboarding.choose_pseudo.next')}
          customStyle={nextButtonStyle}
          isLoading={createUser.isPending}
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
