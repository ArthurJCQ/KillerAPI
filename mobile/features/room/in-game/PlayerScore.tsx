import { useTranslation } from '@miskoune/translate';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

import { COLORS } from '@/constants/theme';
import { Avatar } from '@/shared/components/Avatar';
import { useGetSession } from '@/shared/hooks/useGetSession';

import { useGetRoom } from '../hooks/useGetRoom';

export function PlayerScore() {
  const { roomId } = useLocalSearchParams<{ roomId: string }>();
  const session = useGetSession();
  const room = useGetRoom(roomId);
  const router = useRouter();
  const { t } = useTranslation();

  // Find current player in room to get points
  const currentPlayer = room.data?.players.find(
    (player) => player.id === session.data?.id,
  );

  if (!session.data || !currentPlayer) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Avatar avatarId={session.data.avatar} size={50} />
        <View style={styles.playerInfo}>
          <Text style={styles.playerName}>{session.data.name}</Text>
          <Text style={styles.youLabel}>{t('in_game.player_score.you')}</Text>
        </View>
        {currentPlayer.points !== undefined && (
          <View style={styles.pointsContainer}>
            <Text style={styles.pointsNumber}>{currentPlayer.points}</Text>
            <Text style={styles.pointsLabel}>
              {t('in_game.player_score.points')}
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
          {t('in_game.player_score.how_points_work')}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    marginTop: 10,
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
