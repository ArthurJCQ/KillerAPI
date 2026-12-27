import { BlurView } from 'expo-blur';
import { View, Text } from 'react-native';

import { useTranslation } from '@/locales/translate';
import { type Player } from '@/shared/types/player';

import { styles } from './line.styles';
import { PlayerAvatar } from './player-avatar';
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
