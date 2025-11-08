import { useTranslation } from '@miskoune/translate';
import { BlurView } from 'expo-blur';
import { View, Text, StyleSheet } from 'react-native';

import { COLORS } from '@/constants/theme';
import { type Player } from '@/shared/types/player';

import { PlayerAvatar } from './PlayerAvatar';
import { generateFakeName } from './utils';

interface LineProps {
  player: Player;
  blurred: boolean;
}

export function Line({ player, blurred = false }: LineProps) {
  const { t } = useTranslation();
  const isKilled = player.status === 'KILLED';

  const getStatusBadgeStyle = (status: string) => {
    if (status === 'ALIVE') {
      return styles.statusBadgeAlive;
    }

    return styles.statusBadgeKilled;
  };

  const getStatusText = (status: string) => {
    if (status === 'ALIVE') {
      return t('in_game.game_stats.status.alive');
    }

    return t('in_game.game_stats.status.killed');
  };

  const getDisplayName = () => {
    if (blurred) {
      return generateFakeName(player.id.toString());
    }

    return player.name;
  };

  return (
    <View key={player.id} style={styles.playerCard}>
      <PlayerAvatar blurred={blurred} avatarId={player.avatar} />
      <View style={styles.playerInfo}>
        <View style={styles.playerNameContainer}>
          {blurred ? (
            <View style={styles.blurredNameContainer}>
              <Text
                style={[styles.playerName, isKilled && styles.killedPlayerName]}
              >
                {getDisplayName()}
              </Text>
              <BlurView
                intensity={20}
                tint="dark"
                style={styles.nameBlurOverlay}
              />
            </View>
          ) : (
            <Text
              style={[styles.playerName, isKilled && styles.killedPlayerName]}
            >
              {getDisplayName()}
            </Text>
          )}
          <Text
            style={[styles.statusBadge, getStatusBadgeStyle(player.status)]}
          >
            {getStatusText(player.status)}
          </Text>
        </View>
        {player.points !== undefined && (
          <View style={styles.playerPointsContainer}>
            <Text style={[styles.playerPoints]}>
              {player.points} {t('in_game.game_stats.points')}
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  blurredNameContainer: {
    position: 'relative',
    borderRadius: 5,
    padding: 5,
    overflow: 'hidden',
  },
  nameBlurOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
  },
  playerCard: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 15,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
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
    color: COLORS.errorColor,
  },
  statusBadge: {
    fontSize: 12,
    fontWeight: '600',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  statusBadgeAlive: {
    color: '#10b981',
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
  },
  statusBadgeKilled: {
    color: '#ef4444',
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
  },
  playerPointsContainer: {
    marginTop: 6,
  },
  playerPoints: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.buttonPrimaryColor,
  },
});
