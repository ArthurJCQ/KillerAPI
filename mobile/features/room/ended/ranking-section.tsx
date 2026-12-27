import { Text, View } from 'react-native';

import { useTranslation } from '@/locales/translate';
import { type Player } from '@/shared/types/player';

import { RankingPlayerCard } from './ranking-player-card';
import { styles } from './room.styles';

interface RankingSectionProps {
  players: Player[];
  winnerId?: number;
  currentPlayerId?: number;
}

export function RankingSection({
  players,
  winnerId,
  currentPlayerId,
}: RankingSectionProps) {
  const { t } = useTranslation();

  const sortedPlayers = players.sort((a, b) => {
    if (a.id === winnerId) {
      return -1;
    }

    if (b.id === winnerId) {
      return 1;
    }

    return (b.points || 0) - (a.points || 0);
  });

  return (
    <View style={styles.playersSection}>
      <Text style={styles.sectionTitle}>{t('ended_room.ranking')}</Text>
      <View style={styles.playersContainer}>
        {sortedPlayers.map((player, index) => (
          <RankingPlayerCard
            key={player.id}
            player={player}
            rank={index + 1}
            isWinner={player.id === winnerId}
            isCurrentPlayer={player.id === currentPlayerId}
          />
        ))}
      </View>
    </View>
  );
}
