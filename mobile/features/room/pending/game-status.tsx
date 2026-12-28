import { StyleSheet, Text, View } from 'react-native';

import { COLORS } from '@/constants/theme';
import { m } from '@/paraglide/messages';

import { useGetRoom } from '../hooks/use-get-room';

interface GameStatusProps {
  roomId: string;
}

export function GameStatus({ roomId }: GameStatusProps) {
  const room = useGetRoom(roomId);
  const getPlayersConditionText = () => {
    if (room.data?.isGameMastered) {
      return m.pending_room_game_status_conditions_players_game_master();
    }
    return m.pending_room_game_status_conditions_players_free_for_all();
  };

  const getMissionsConditionText = () => {
    if (room.data?.isGameMastered) {
      return m.pending_room_game_status_conditions_missions_game_master();
    }

    return m.pending_room_game_status_conditions_missions_free_for_all();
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
          {m.pending_room_game_status_title()}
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
