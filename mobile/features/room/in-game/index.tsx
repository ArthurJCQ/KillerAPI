import { useTranslation } from '@miskoune/translate';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { View, StyleSheet, ScrollView, RefreshControl } from 'react-native';

import { COLORS } from '@/constants/theme';
import SettingsIcon from '@/shared/assets/icons/settings.svg';
import { FadeInView } from '@/shared/components/FadeInView';
import { Header } from '@/shared/components/Header';
import { LoadingState } from '@/shared/components/LoadingState';
import { useErrorHandler } from '@/shared/hooks/useErrorHandler';
import { useGetSession } from '@/shared/hooks/useGetSession';

import { useGetRoom } from '../hooks/useGetRoom';
import { useLeaveRoom } from '../hooks/useLeaveRoom';
import { ErrorState } from '../state/ErrorState';

import { Actions } from './actions';
import { MissionView } from './MissionView';
import { PlayerList } from './player-list';
import { Dead } from './player-status/Dead';
import { Dying } from './player-status/Dying';
import { Spectating } from './player-status/Spectating';
import { PlayerScore } from './PlayerScore';

export function InGameRoom() {
  const { roomId } = useLocalSearchParams<{ roomId: string }>();
  const session = useGetSession();
  const room = useGetRoom(roomId);
  const leaveRoom = useLeaveRoom();
  const { handleError } = useErrorHandler();
  const router = useRouter();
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
    return <Spectating />;
  }

  if (session.data?.status === 'DYING') {
    return <Dying />;
  }

  if (
    session.data?.status === 'KILLED' ||
    !session.data?.assignedMission ||
    !session.data?.target
  ) {
    return <Dead />;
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
            roomId={roomId}
            mission={session.data.assignedMission}
            targetPlayer={session.data.target}
          />
          <View style={styles.divider} />
          <PlayerScore />
          <PlayerList blurred={true} />
        </ScrollView>
        <Actions roomId={roomId} />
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
  divider: {
    height: 1,
    backgroundColor: COLORS.inputBorderColor,
    marginVertical: 20,
  },
});
