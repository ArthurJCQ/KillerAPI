import { useTranslation } from '@miskoune/translate';
import { Alert, StyleSheet, Text, View } from 'react-native';

import { COLORS } from '@/constants/theme';
import { Button } from '@/shared/components/Button';
import { useErrorHandler } from '@/shared/hooks/useErrorHandler';
import { useGetSession } from '@/shared/hooks/useGetSession';
import { trackEvent } from '@/utils/analytics';

import { useGetRoom } from '../hooks/useGetRoom';

import { useStartRoom } from './hooks/useStartRoom';

interface GameStatusProps {
  roomId: string;
}

export function GameStatus({ roomId }: GameStatusProps) {
  const room = useGetRoom(roomId);
  const startRoom = useStartRoom();
  const { handleError } = useErrorHandler();
  const session = useGetSession();
  const { t } = useTranslation();

  const handleStartRoom = () => {
    if (session.data?.id !== room.data?.admin.id) {
      return Alert.alert(
        t('pending_room.game_status.cannot_start_title'),
        t('pending_room.game_status.cannot_start_message'),
      );
    }
    trackEvent.track('Game Started', {
      isGameMastered: room.data?.isGameMastered,
      playerCount: room.data?.players.length,
      missionCount: room.data?.missions.length,
    });
    startRoom.mutate(roomId, { onError: handleError });
  };

  const getPlayersConditionText = () => {
    if (room.data?.isGameMastered) {
      return t('pending_room.game_status.conditions.players_game_master');
    }
    return t('pending_room.game_status.conditions.players_free_for_all');
  };

  const getMissionsConditionText = () => {
    if (room.data?.isGameMastered) {
      return t('pending_room.game_status.conditions.missions_game_master');
    }

    return t('pending_room.game_status.conditions.missions_free_for_all');
  };

  const roomHasEnoughMissions = () => {
    if (room.data?.isGameMastered) {
      return room.data?.hasEnoughMissions;
    }

    return room.data?.hasEnoughMissions && room.data?.allPlayersAddedMissions;
  };

  return (
    <View style={styles.gameStatusSection}>
      <View style={styles.conditionsContainer}>
        <Text style={styles.sectionTitle}>
          {t('pending_room.game_status.title')}
        </Text>
        <View style={styles.conditionItem}>
          <Text style={styles.conditionText}>{getPlayersConditionText()}</Text>
          <Text
            style={[
              styles.conditionStatus,
              room.data?.hasEnoughPlayers && styles.conditionMet,
            ]}
          >
            {room.data?.hasEnoughPlayers ? '✓' : '✗'}
          </Text>
        </View>

        <View style={styles.conditionItem}>
          <Text style={styles.conditionText}>{getMissionsConditionText()}</Text>
          <Text
            style={[
              styles.conditionStatus,
              roomHasEnoughMissions() && styles.conditionMet,
            ]}
          >
            {roomHasEnoughMissions() ? '✓' : '✗'}
          </Text>
        </View>
        <Button
          color="secondary"
          onPress={handleStartRoom}
          text={t('pending_room.game_status.start_button')}
          disabled={
            !roomHasEnoughMissions() ||
            !room.data?.hasEnoughPlayers ||
            startRoom.isPending
          }
          isLoading={startRoom.isPending}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  gameStatusSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimaryColor,
    marginBottom: 8,
  },
  conditionsContainer: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 15,
    padding: 15,
    gap: 12,
  },
  conditionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  conditionText: {
    flex: 1,
    fontSize: 14,
    color: COLORS.textSecondaryColor,
    marginRight: 10,
  },
  conditionStatus: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.errorColor,
  },
  conditionMet: {
    color: COLORS.greenColor,
  },
});
