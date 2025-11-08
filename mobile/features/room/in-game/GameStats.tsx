import { useTranslation } from '@miskoune/translate';
import { useLocalSearchParams } from 'expo-router';
import { View, Text, StyleSheet } from 'react-native';

import { COLORS } from '@/constants/theme';
import { Avatar } from '@/shared/components/Avatar';
import { type Player } from '@/shared/types/player';

import { useGetRoom } from '../hooks/useGetRoom';

export function GameStats() {
  const { roomId } = useLocalSearchParams<{ roomId: string }>();
  const room = useGetRoom(roomId);
  const { t } = useTranslation();

  const getPlayersAlive = () => {
    return (
      room.data?.players.filter((player) => player.status === 'ALIVE') || []
    );
  };

  const getPlayersKilled = () => {
    return (
      room.data?.players.filter((player) => player.status === 'KILLED') || []
    );
  };

  const getPlayerStatusColor = (status: string) => {
    switch (status) {
      case 'ALIVE':
        return '#4CAF50'; // Vert pour vivant
      case 'KILLED':
        return '#FF6B6B'; // Rouge pour mort
      case 'SPECTATING':
        return COLORS.textSecondaryColor; // Gris pour spectateur
      default:
        return COLORS.textSecondaryColor;
    }
  };

  const getPlayerStatusEmoji = (status: string) => {
    switch (status) {
      case 'ALIVE':
        return '💚';
      case 'KILLED':
        return '💀';
      case 'SPECTATING':
        return '👁️';
      default:
        return '❓';
    }
  };

  const getPlayerStatusText = (status: string) => {
    switch (status) {
      case 'ALIVE':
        return t('in_game.game_stats.status.alive');
      case 'KILLED':
        return t('in_game.game_stats.status.killed');
      case 'SPECTATING':
        return t('in_game.game_stats.status.spectator');
      default:
        return 'Inconnu';
    }
  };

  const alivePlayers = getPlayersAlive();
  const killedPlayers = getPlayersKilled();

  return (
    <View>
      {/* Alive Players */}
      {alivePlayers.length > 0 && (
        <View style={styles.playersSection}>
          <Text style={styles.sectionTitle}>
            {t('in_game.game_stats.alive', { count: alivePlayers.length })}
          </Text>
          <Text style={styles.sectionDescription}>
            {t('in_game.game_stats.alive_description')}
          </Text>
          <View style={styles.playersContainer}>
            {alivePlayers.map((player: Player) => (
              <View key={player.id} style={styles.playerCard}>
                <Avatar avatarId={player.avatar} size={70} />
                <View style={styles.playerInfo}>
                  <View style={styles.playerNameContainer}>
                    <Text style={styles.playerName}>{player.name}</Text>
                    {player.id === room.data?.admin.id && (
                      <Text style={styles.adminBadge}>{t('common.admin')}</Text>
                    )}
                  </View>
                  <View style={styles.playerStatusContainer}>
                    <Text style={styles.playerStatusEmoji}>
                      {getPlayerStatusEmoji(player.status)}
                    </Text>
                    <Text
                      style={[
                        styles.playerStatus,
                        { color: getPlayerStatusColor(player.status) },
                      ]}
                    >
                      {getPlayerStatusText(player.status)}
                    </Text>
                  </View>
                  {player.points !== undefined && (
                    <View style={styles.playerPointsContainer}>
                      <Text style={styles.playerPoints}>
                        ⭐ {player.points} {t('in_game.game_stats.points')}
                      </Text>
                    </View>
                  )}
                </View>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* Killed Players */}
      {killedPlayers.length > 0 && (
        <View style={styles.playersSection}>
          <Text style={styles.sectionTitle}>
            {t('in_game.game_stats.killed', { count: killedPlayers.length })}
          </Text>
          <Text style={styles.sectionDescription}>
            {t('in_game.game_stats.killed_description')}
          </Text>
          <View style={styles.playersContainer}>
            {killedPlayers.map((player: Player) => (
              <View
                key={player.id}
                style={[styles.playerCard, styles.killedPlayerCard]}
              >
                <Avatar
                  avatarId={player.avatar}
                  size={70}
                  style={styles.killedAvatar}
                />
                <View style={styles.playerInfo}>
                  <View style={styles.playerNameContainer}>
                    <Text style={[styles.playerName, styles.killedPlayerName]}>
                      {player.name}
                    </Text>
                    {player.id === room.data?.admin.id && (
                      <Text style={styles.adminBadge}>{t('common.admin')}</Text>
                    )}
                  </View>
                  <View style={styles.playerStatusContainer}>
                    <Text style={styles.playerStatusEmoji}>
                      {getPlayerStatusEmoji(player.status)}
                    </Text>
                    <Text
                      style={[
                        styles.playerStatus,
                        { color: getPlayerStatusColor(player.status) },
                      ]}
                    >
                      {getPlayerStatusText(player.status)}
                    </Text>
                  </View>
                  {player.points !== undefined && (
                    <View style={styles.playerPointsContainer}>
                      <Text
                        style={[styles.playerPoints, styles.killedPlayerPoints]}
                      >
                        ⭐ {player.points} {t('in_game.game_stats.points')}
                      </Text>
                    </View>
                  )}
                </View>
              </View>
            ))}
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  playersSection: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textPrimaryColor,
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 14,
    color: COLORS.textSecondaryColor,
    marginBottom: 15,
  },
  playersContainer: {
    gap: 12,
  },
  playerCard: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 15,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  killedPlayerCard: {
    opacity: 0.7,
    backgroundColor: '#2A2A2A',
  },
  killedAvatar: {
    opacity: 0.6,
  },
  playerInfo: {
    flex: 1,
    marginLeft: 15,
  },
  playerNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  playerName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimaryColor,
  },
  killedPlayerName: {
    textDecorationLine: 'line-through',
    color: COLORS.textSecondaryColor,
  },
  adminBadge: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.buttonPrimaryColor,
    backgroundColor: COLORS.primaryBackgroundColor,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  playerStatusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  playerStatusEmoji: {
    fontSize: 14,
  },
  playerStatus: {
    fontSize: 14,
    fontWeight: '500',
  },
  playerPointsContainer: {
    marginTop: 6,
  },
  playerPoints: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.buttonPrimaryColor,
  },
  killedPlayerPoints: {
    color: COLORS.textSecondaryColor,
  },
});
