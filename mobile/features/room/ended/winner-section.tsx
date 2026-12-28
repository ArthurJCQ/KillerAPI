import { Text, View } from 'react-native';

import { m } from '@/paraglide/messages';
import { Avatar } from '@/shared/components/avatar';
import { type Player } from '@/shared/types/player';

import { styles } from './room.styles';

interface WinnerSectionProps {
  winner: Player;
}

export function WinnerSection({ winner }: WinnerSectionProps) {
  return (
    <View style={styles.winnerSection}>
      <Text style={styles.winnerTitle}>{m.ended_room_winner()}</Text>
      <View style={styles.winnerCard}>
        <Avatar avatarId={winner.avatar} size={100} />
        <View style={styles.winnerInfo}>
          <Text style={styles.winnerName}>{winner.name}</Text>
          {winner.points !== undefined && (
            <Text style={styles.winnerPoints}>
              {winner.points} {m.ended_room_points()}
            </Text>
          )}
          <Text style={styles.winnerSubtitle}>
            {m.ended_room_congratulations()}
          </Text>
        </View>
      </View>
    </View>
  );
}
