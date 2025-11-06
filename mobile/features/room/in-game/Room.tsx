import { useTranslation } from '@miskoune/translate';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { View, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS } from '@/constants/theme';
import { FadeInView } from '@/shared/components/FadeInView';
import { Header } from '@/shared/components/Header';
import { LoadingState } from '@/shared/components/LoadingState';
import { useErrorHandler } from '@/shared/hooks/useErrorHandler';
import { useGetSession } from '@/shared/hooks/useGetSession';

import { useGetRoom } from '../hooks/useGetRoom';
import { useLeaveRoom } from '../hooks/useLeaveRoom';
import { ErrorState } from '../state/ErrorState';

import { DeadView } from './DeadView';
import { DyingView } from './DyingView';
import { GameStats } from './GameStats';
import { GuessKiller } from './GuessKiller';
import SettingsIcon from './icons/settings.svg';
import { MissionView } from './MissionView';
import { RequestKill } from './RequestKill';
import { SpectatingView } from './SpectatingView';

export function InGameRoom() {
  const { roomId } = useLocalSearchParams<{ roomId: string }>();
  const session = useGetSession();
  const room = useGetRoom(roomId);
  const leaveRoom = useLeaveRoom();
  const { handleError } = useErrorHandler();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();

  const handleRefresh = () => {
    session.refetch();
  };

  const handleLeaveRoom = () => {
    leaveRoom.mutate(session.data?.id, { onError: handleError });
  };

  if (room.isPending) {
    return <LoadingState />;
  }

  if (room.error) {
    return (
      <ErrorState
        refresh={handleRefresh}
        leaveRoom={handleLeaveRoom}
        refreshLoading={room.isPending}
        leaveRoomLoading={false}
      />
    );
  }

  if (session.data?.status === 'SPECTATING') {
    return <SpectatingView />;
  }

  if (session.data?.status === 'DYING') {
    return <DyingView session={session.data} />;
  }

  if (
    session.data?.status === 'KILLED' ||
    !session.data?.assignedMission ||
    !session.data?.target
  ) {
    return <DeadView />;
  }

  return (
    <View style={styles.container}>
      <FadeInView style={styles.content}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollViewContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={session.isPending}
              onRefresh={session.refetch}
            />
          }
        >
          <Header
            title={t('in_game.title')}
            rightAction={{
              icon: SettingsIcon,
              onPress: () => router.push(`/room/${roomId}/in-game/settings`),
            }}
          />

          <MissionView
            mission={session.data.assignedMission}
            targetPlayer={session.data.target}
          />
          <GameStats />
        </ScrollView>
        <View
          style={{
            marginBottom: insets.bottom + 10,
            borderTopWidth: 1,
            borderTopColor: COLORS.inputBorderColor,
            gap: 12,
          }}
        >
          <RequestKill session={session.data} />
          {room.data?.players.filter((player) => player.status === 'ALIVE')
            .length > 2 && (
            <GuessKiller
              session={session.data}
              alivePlayers={room.data?.players.filter(
                (player) => player.status === 'ALIVE',
              )}
            />
          )}
        </View>
      </FadeInView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primaryBackgroundColor,
  },
  content: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    flexGrow: 1,
  },
});
