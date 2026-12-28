import { FlatList } from 'react-native';

import { type Player } from '@/shared/types/player';

import { PlayerListItem } from './player-list-item';
import { styles } from './player-list.styles';

interface PlayerListProps {
  availablePlayers: Player[];
  selectedPlayer: Player | null;
  onSelectPlayer: (player: Player) => void;
}

export function PlayerList({
  availablePlayers,
  selectedPlayer,
  onSelectPlayer,
}: PlayerListProps) {
  return (
    <FlatList
      data={availablePlayers}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <PlayerListItem
          player={item}
          isSelected={selectedPlayer?.id === item.id}
          onPress={() => onSelectPlayer(item)}
        />
      )}
      style={styles.playersList}
      contentContainerStyle={styles.playersListContent}
    />
  );
}
