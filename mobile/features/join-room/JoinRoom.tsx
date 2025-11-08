import { useTranslation } from '@miskoune/translate';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  View,
  TouchableWithoutFeedback,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS } from '@/constants/theme';
import { Button } from '@/shared/components/Button';
import { Header } from '@/shared/components/Header';
import { Input } from '@/shared/components/Input';
import { useErrorHandler } from '@/shared/hooks/useErrorHandler';
import { useGetSession } from '@/shared/hooks/useGetSession';
import { useUpdatePlayer } from '@/shared/hooks/useUpdatePlayer';
import { trackEvent } from '@/utils/analytics';

export function JoinRoom() {
  const { code } = useLocalSearchParams<{ code?: string }>();
  const [roomCode, setRoomCode] = useState('');
  const { handleError } = useErrorHandler();
  const insets = useSafeAreaInsets();
  const updatePlayer = useUpdatePlayer();
  const { data: session } = useGetSession();
  const { t } = useTranslation();

  // Pre-fill room code if coming from deep link
  useEffect(() => {
    if (code) {
      setRoomCode(code);
    }
  }, [code]);

  const handleRoomName = () => {
    trackEvent.track('Room Joined', { roomCode });
    updatePlayer.mutate(
      { id: session?.id, room: roomCode },
      {
        onSuccess: ({ room }) => router.push(`/room/${room?.id}/pending`),
        onError: handleError,
      },
    );
  };

  const handleBackPress = () => {
    if (code) {
      trackEvent.track('Deep Link - Room Join - Canceled', { roomCode });
      router.dismissTo('/');
    } else {
      router.back();
    }
  };

  return (
    <View style={[styles.content]}>
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <Header
          title={t('join_room.title')}
          showBackButton
          onBackPress={handleBackPress}
        />
        <TouchableWithoutFeedback>
          <View style={styles.view}>
            <Image
              source={require('./images/join-room.png')}
              style={styles.image}
            />
            <Input
              label={t('join_room.code_label')}
              value={roomCode}
              setValue={(name) => setRoomCode(name)}
            />
          </View>
        </TouchableWithoutFeedback>

        <View
          style={[styles.buttonContainer, { marginBottom: insets.bottom + 10 }]}
        >
          <Button
            disabled={!roomCode || updatePlayer.isPending}
            color="secondary"
            onPress={handleRoomName}
            text={t('join_room.join_button')}
            isLoading={updatePlayer.isPending}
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
    display: 'flex',
    flex: 1,
    paddingHorizontal: 20,
    gap: 20,
  },
  scrollViewContent: {
    flexGrow: 1,
  },
  buttonContainer: {
    padding: 20,
    paddingBottom: 0,
  },
  image: {
    height: 200,
    width: 200,
    alignSelf: 'center',
  },
});
