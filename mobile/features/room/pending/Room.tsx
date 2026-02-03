import { useTranslation } from '@miskoune/translate';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { View, StyleSheet, ScrollView, RefreshControl } from 'react-native';

import { COLORS } from '@/constants/theme';
import SettingsIcon from '@/shared/assets/icons/settings.svg';
import { FadeInView } from '@/shared/components/FadeInView';
import { Header } from '@/shared/components/Header';
import { useErrorHandler } from '@/shared/hooks/useErrorHandler';
import { useGetSession } from '@/shared/hooks/useGetSession';

import { LoadingState } from '../../../shared/components/LoadingState';
import { useGetRoom } from '../hooks/useGetRoom';
import { useLeaveRoom } from '../hooks/useLeaveRoom';
import { ErrorState } from '../state/ErrorState';

import { FooterActions } from './FooterActions';
import { Players } from './Players';
import { RoomCode } from './RoomCode';

export function PendingRoom() {
  const { roomId } = useLocalSearchParams<{ roomId: string }>();
  const router = useRouter();
  const session = useGetSession();
  const room = useGetRoom(roomId);
  const { handleError } = useErrorHandler();
  const leaveRoom = useLeaveRoom();
  const { t } = useTranslation();

  const handleRefresh = async () => {
    await Promise.allSettled([room.refetch(), session.refetch()]);
  };

  const handleLeaveRoom = () => {
    leaveRoom.mutate(undefined, {
      onError: handleError,
      onSettled: () => router.replace('/'),
    });
  };

  if (room.isPending) {
    return <LoadingState />;
  }

  if (room.error) {
    return (
      <ErrorState
        refresh={handleRefresh}
        refreshLoading={room.isPending}
        leaveRoomLoading={leaveRoom.isPending}
        leaveRoom={handleLeaveRoom}
      />
    );
  }

  const shouldShowFooterActions =
    !room.data?.isGameMastered ||
    (room.data?.isGameMastered &&
      session.data?.currentPlayer?.id === room.data?.admin.id);

  return (
    <View style={styles.container}>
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
        <Header
          title={t('pending_room.title')}
          rightAction={{
            icon: SettingsIcon,
            onPress: () => router.push(`/room/${roomId}/pending/settings`),
            testID: 'room-settings-icon',
          }}
        />

        <FadeInView style={styles.content}>
          <RoomCode roomCode={room.data?.id} />
          <Players roomId={room.data?.id} />
        </FadeInView>
      </ScrollView>

      {shouldShowFooterActions && (
        <FooterActions
          roomId={room.data?.id}
          isGameMastered={room.data?.isGameMastered}
        />
      )}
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
    paddingHorizontal: 20,
    marginTop: -20,
  },
  scrollViewContent: {
    flexGrow: 1,
  },
});
