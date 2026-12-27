import { useLocalSearchParams, useRouter } from 'expo-router';
import { View, ScrollView, Alert, RefreshControl } from 'react-native';

import { useTranslation } from '@/locales/translate';
import { Button } from '@/shared/components/button';
import { FadeInView } from '@/shared/components/fade-in-view';
import { Header } from '@/shared/components/header';
import { LanguageSelector } from '@/shared/components/language-selector';
import { useErrorHandler } from '@/shared/hooks/use-error-handler';
import { useGetSession } from '@/shared/hooks/use-get-session';
import { type Player } from '@/shared/types/player';
import { trackEvent } from '@/utils/analytics';

import { useGetRoom } from '../hooks/use-get-room';
import { useLeaveRoom } from '../hooks/use-leave-room';

import { KickPlayersSection } from './kick-players-section';
import { styles } from './settings.styles';

export function Settings() {
  const { roomId } = useLocalSearchParams<{ roomId: string }>();
  const router = useRouter();
  const { handleError } = useErrorHandler();
  const session = useGetSession();
  const room = useGetRoom(roomId);
  const leaveRoom = useLeaveRoom();
  const { t } = useTranslation();

  const handleLeaveRoom = () => {
    trackEvent.track('Room Left', { from: 'in_game_settings' });
    leaveRoom.mutate(undefined, { onError: handleError });
  };

  const confirmLeaveRoom = () => {
    Alert.alert(
      t('pending_room.settings.leave_confirm_in_game.title'),
      t('pending_room.settings.leave_confirm_in_game.message'),
      [
        {
          text: t('pending_room.settings.leave_confirm_in_game.cancel'),
          style: 'cancel',
        },
        {
          text: t('pending_room.settings.leave_confirm_in_game.confirm'),
          style: 'destructive',
          onPress: handleLeaveRoom,
        },
      ],
    );
  };

  const handleGoBack = () => {
    router.back();
  };

  const isAdmin = session.data?.currentPlayer?.id === room.data?.admin.id;

  const kickablePlayer =
    room.data?.players.filter(
      (player: Player) =>
        player.id !== session.data?.currentPlayer?.id &&
        player.status === 'ALIVE',
    ) || [];

  return (
    <View style={styles.container}>
      <Header
        title={t('in_game.settings.title')}
        showBackButton
        onBackPress={handleGoBack}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollViewContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={room.isPending}
            onRefresh={() => void room.refetch()}
          />
        }
      >
        <FadeInView style={styles.content}>
          <LanguageSelector />

          {isAdmin && kickablePlayer.length > 0 && (
            <KickPlayersSection players={kickablePlayer} />
          )}

          <View style={styles.actions}>
            <Button
              color="secondary"
              text={t('in_game.settings.review_tutorial')}
              onPress={() => {
                trackEvent.track('Tutorial Reopened', {
                  from: 'in_game_settings',
                });
                router.push('/onboarding/how-to-play');
              }}
              isLoading={leaveRoom.isPending}
            />
            <Button
              color="destructive"
              text={t('in_game.settings.leave_game')}
              onPress={confirmLeaveRoom}
              isLoading={leaveRoom.isPending}
            />
          </View>
        </FadeInView>
      </ScrollView>
    </View>
  );
}
