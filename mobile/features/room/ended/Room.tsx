import { useLocalSearchParams, useRouter } from 'expo-router';
import { View, ScrollView, RefreshControl } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTranslation } from '@/locales/translate';
import { Button } from '@/shared/components/button';
import { FadeInView } from '@/shared/components/fade-in-view';
import { useErrorHandler } from '@/shared/hooks/use-error-handler';
import { useGetSession } from '@/shared/hooks/use-get-session';
import { trackEvent } from '@/utils/analytics';

import { LoadingState } from '../../../shared/components/loading-state';
import { useGetRoom } from '../hooks/use-get-room';
import { useLeaveRoom } from '../hooks/use-leave-room';
import { ErrorState } from '../state/error-state';

import { RankingSection } from './ranking-section';
import { styles } from './room.styles';
import { SummarySection } from './summary-section';
import { WinnerSection } from './winner-section';

export function EndedRoom() {
  const { roomId } = useLocalSearchParams<{ roomId: string }>();
  const router = useRouter();
  const session = useGetSession();
  const room = useGetRoom(roomId);
  const leaveRoom = useLeaveRoom();
  const { handleError } = useErrorHandler();
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const handleRefresh = () => {
    Promise.all([room.refetch(), session.refetch()]);
  };

  const handleLeaveRoom = () => {
    trackEvent.track('New Game Started', { from: 'ended_room' });
    leaveRoom.mutate(undefined, { onError: handleError });
  };

  if (room.isPending) {
    return <LoadingState />;
  }

  if (room.error) {
    return (
      <ErrorState
        refresh={handleRefresh}
        refreshLoading={room.isPending}
        leaveRoom={() => router.push('/')}
        leaveRoomLoading={false}
      />
    );
  }

  return (
    <View style={styles.container}>
      <FadeInView style={styles.content}>
        <ScrollView
          contentContainerStyle={styles.scrollViewContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={room.isPending}
              onRefresh={handleRefresh}
            />
          }
        >
          {room.data.winner && <WinnerSection winner={room.data.winner} />}
          <SummarySection
            playersCount={room.data.players.length}
            missionsCount={room.data.missions.length}
          />
          <RankingSection
            players={room.data.players}
            winnerId={room.data.winner?.id}
            currentPlayerId={session.data?.currentPlayer?.id}
          />
        </ScrollView>
        <View
          style={[styles.actionsSection, { paddingBottom: insets.bottom + 10 }]}
        >
          <Button
            color="primary"
            text={t('ended_room.new_game')}
            onPress={handleLeaveRoom}
            isLoading={leaveRoom.isPending}
          />
        </View>
      </FadeInView>
    </View>
  );
}
