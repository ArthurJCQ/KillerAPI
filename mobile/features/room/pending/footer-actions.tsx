import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS } from '@/constants/theme';
import { useTranslation } from '@/locales/translate';
import { Button } from '@/shared/components/button';
import { useErrorHandler } from '@/shared/hooks/use-error-handler';
import { useGetSession } from '@/shared/hooks/use-get-session';
import { trackEvent } from '@/utils/analytics';

import { useGetRoom } from '../hooks/use-get-room';

import { useStartRoom } from './hooks/use-start-room';

interface FooterActionsProps {
  roomId: string;
  isGameMastered: boolean;
}

export function FooterActions({ roomId, isGameMastered }: FooterActionsProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const session = useGetSession();
  const room = useGetRoom(roomId);
  const startRoom = useStartRoom();
  const { handleError } = useErrorHandler();

  const getManageMissionsButtonText = () => {
    if (isGameMastered) {
      return t('pending_room.missions.game_master_title');
    }

    return t('pending_room.missions.title');
  };

  const roomHasEnoughMissions = () => {
    if (room.data?.isGameMastered) {
      return room.data?.hasEnoughMissions;
    }

    return room.data?.hasEnoughMissions && room.data?.allPlayersAddedMissions;
  };

  const handleStartRoom = () => {
    trackEvent.track('Game Started', {
      isGameMastered: room.data?.isGameMastered,
      playerCount: room.data?.players.length,
      missionCount: room.data?.missions.length,
    });
    startRoom.mutate(roomId, { onError: handleError });
  };

  return (
    <View style={[styles.bottomActions, { paddingBottom: insets.bottom + 10 }]}>
      <Button
        color="primary"
        onPress={() => {
          trackEvent.track('Manage Missions Clicked', {
            isGameMastered,
            from: 'pending_room',
          });
          router.push(`/room/${roomId}/pending/missions`);
        }}
        text={getManageMissionsButtonText()}
      />
      {room.data?.admin.id === session.data?.currentPlayer?.id && (
        <Button
          color="success"
          onPress={handleStartRoom}
          text={t('pending_room.game_status.start_button')}
          disabled={
            !roomHasEnoughMissions() ||
            !room.data?.hasEnoughPlayers ||
            startRoom.isPending
          }
          isLoading={startRoom.isPending}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  bottomActions: {
    paddingHorizontal: 20,
    paddingTop: 20,
    backgroundColor: COLORS.primaryBackgroundColor,
    borderTopWidth: 1,
    borderTopColor: COLORS.inputBorderColor,
    gap: 10,
  },
});
