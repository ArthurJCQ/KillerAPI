import { Text, View } from 'react-native';

import { useTranslation } from '@/locales/translate';
import { Avatar } from '@/shared/components/avatar';
import { type Player } from '@/shared/types/player';

import { STATUS_COLORS, STATUS_TEXT_KEYS } from './player-status';
import { styles } from './room.styles';

interface RankingPlayerCardProps {
  player: Player;
  rank: number;
  isWinner: boolean;
  isCurrentPlayer: boolean;
}

export function RankingPlayerCard({
  player,
  rank,
  isWinner,
  isCurrentPlayer,
}: RankingPlayerCardProps) {
  const { t } = useTranslation();
  const statusTextKey = STATUS_TEXT_KEYS[player.status];
  const statusText = statusTextKey ? t(statusTextKey) : player.status;

  return (
    <View style={styles.playerCard}>
      <View style={styles.playerRank}>
        <Text style={styles.rankNumber}>{rank}</Text>
      </View>
      <Avatar avatarId={player.avatar} size={60} />
      <View style={styles.playerInfo}>
        <View style={styles.playerNameContainer}>
          <Text style={styles.playerName}>{player.name}</Text>
          {isWinner && <Text style={styles.winnerBadge}>👑</Text>}
          {isCurrentPlayer && (
            <Text style={styles.youBadge}>{t('common.you')}</Text>
          )}
        </View>
        <View style={styles.playerDetailsRow}>
          <Text
            style={[
              styles.playerStatus,
              { color: STATUS_COLORS[player.status] },
            ]}
          >
            {statusText}
          </Text>
          {player.points !== undefined && (
            <>
              <Text style={styles.playerDetailsSeparator}>•</Text>
              <Text style={styles.playerPoints}>
                {player.points} {t('ended_room.points')}
              </Text>
            </>
          )}
        </View>
      </View>
    </View>
  );
}
