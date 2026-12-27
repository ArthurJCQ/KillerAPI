import { router } from 'expo-router';
import { useState } from 'react';
import { View, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTranslation } from '@/locales/translate';
import { Button } from '@/shared/components/button';
import { Header } from '@/shared/components/header';
import { useErrorHandler } from '@/shared/hooks/use-error-handler';
import { trackEvent } from '@/utils/analytics';

import { styles } from './create-room.styles';
import { useCreateRoom } from './hooks/use-create-room';
import { ModeCard } from './mode-card';

export function CreateRoom() {
  const [isGameMastered, setIsGameMastered] = useState(false);
  const { handleError } = useErrorHandler();
  const insets = useSafeAreaInsets();
  const createRoom = useCreateRoom();
  const { t } = useTranslation();

  const handleCreateRoom = () => {
    trackEvent.track('Room Created', {
      gameMode: isGameMastered ? 'game_master' : 'free_for_all',
    });
    createRoom.mutate(
      { isGameMastered },
      {
        onSuccess: ({ id }) => router.push(`/room/${id}/pending`),
        onError: handleError,
      },
    );
  };

  const selectMode = (gameMastered: boolean) => {
    trackEvent.track('Game Mode Selected', {
      mode: gameMastered ? 'game_master' : 'free_for_all',
    });
    setIsGameMastered(gameMastered);
  };

  const createButtonStyle = { marginBottom: insets.bottom + 10 };

  return (
    <View style={[styles.content]}>
      <ScrollView
        contentContainerStyle={styles.scrollViewContent}
        showsVerticalScrollIndicator={false}
      >
        <Header title={t('create_room.title')} showBackButton />

        <View style={styles.view}>
          <View style={styles.modeSection}>
            <ModeCard
              selected={!isGameMastered}
              image={require('./images/free-for-all.png')}
              title={t('create_room.free_for_all.title')}
              description={t('create_room.free_for_all.description')}
              advantage={t('create_room.free_for_all.advantage')}
              onPress={() => selectMode(false)}
            />
            <ModeCard
              selected={isGameMastered}
              image={require('./images/game-master.png')}
              title={t('create_room.game_master.title')}
              description={t('create_room.game_master.description')}
              advantage={t('create_room.game_master.advantage')}
              onPress={() => selectMode(true)}
            />
          </View>
        </View>
      </ScrollView>
      <View style={[styles.buttonContainer]}>
        <Button
          disabled={createRoom.isPending}
          color="primary"
          onPress={handleCreateRoom}
          text={t('create_room.create_button')}
          customStyle={createButtonStyle}
          isLoading={createRoom.isPending}
        />
      </View>
    </View>
  );
}
