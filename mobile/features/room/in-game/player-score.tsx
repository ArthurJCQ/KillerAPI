import { useLocalSearchParams, useRouter } from 'expo-router';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

import { COLORS } from '@/constants/theme';
import { m } from '@/paraglide/messages';
import { Avatar } from '@/shared/components/avatar';
import { useGetSession } from '@/shared/hooks/use-get-session';

export function PlayerScore() {
  const { roomId } = useLocalSearchParams<{ roomId: string }>();
  const session = useGetSession();

  const router = useRouter();

  if (!session.data?.currentPlayer) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.playersTitle}>{m.in_game_player_score_title()}</Text>
      <View style={styles.card}>
        <Avatar avatarId={session.data.avatar} size={50} />
        <View style={styles.playerInfo}>
          <Text style={styles.playerName}>{session.data.name}</Text>
          <Text style={styles.youLabel}>{m.in_game_player_score_you()}</Text>
        </View>
        {session.data?.currentPlayer?.points !== undefined && (
          <View style={styles.pointsContainer}>
            <Text style={styles.pointsNumber}>
              {session.data?.currentPlayer?.points}
            </Text>
            <Text style={styles.pointsLabel}>
              {m.in_game_player_score_points()}
            </Text>
          </View>
        )}
      </View>
      <TouchableOpacity
        style={styles.helpLink}
        onPress={() =>
          router.push(`/room/${roomId}/in-game/points-explanation`)
        }
        activeOpacity={0.7}
      >
        <Text style={styles.helpLinkText}>
          {m.in_game_player_score_how_points_work()}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: 20,
  },

  playersTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimaryColor,
    marginBottom: 20,
  },
  card: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 15,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.buttonPrimaryColor,
  },
  playerInfo: {
    flex: 1,
    marginLeft: 12,
  },
  playerName: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimaryColor,
    marginBottom: 2,
  },
  youLabel: {
    fontSize: 14,
    color: COLORS.buttonPrimaryColor,
    fontWeight: '600',
  },
  pointsContainer: {
    alignItems: 'center',
    backgroundColor: COLORS.primaryBackgroundColor,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  pointsNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.buttonPrimaryColor,
    marginBottom: 2,
  },
  pointsLabel: {
    fontSize: 12,
    color: COLORS.textSecondaryColor,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  helpLink: {
    marginTop: 12,
    alignItems: 'center',
    paddingVertical: 8,
  },
  helpLinkText: {
    fontSize: 14,
    color: COLORS.buttonPrimaryColor,
    fontWeight: '600',
  },
});
