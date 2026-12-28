import { Text, View } from 'react-native';

import { m } from '@/paraglide/messages';
import { Avatar } from '@/shared/components/avatar';
import { type Player } from '@/shared/types/player';

import { STATUS_COLORS, STATUS_TEXTS } from './player-status';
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
  const statusText = STATUS_TEXTS[player.status]?.() ?? player.status;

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
            <Text style={styles.youBadge}>{m.common_you()}</Text>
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
                {player.points} {m.ended_room_points()}
              </Text>
            </>
          )}
        </View>
      </View>
    </View>
  );
}
