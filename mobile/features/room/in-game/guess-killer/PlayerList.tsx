import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { COLORS } from '@/constants/theme';
import { type Player } from '@/shared/types/player';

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

interface PlayerListItemProps {
  player: Player;
  isSelected: boolean;
  onPress: () => void;
}

function PlayerListItem({ player, isSelected, onPress }: PlayerListItemProps) {
  return (
    <TouchableOpacity
      style={[styles.playerItem, isSelected && styles.selectedPlayerItem]}
      onPress={onPress}
    >
      <Text style={styles.playerName}>{player.name}</Text>
      {isSelected && (
        <View style={styles.checkmark}>
          <Text style={styles.checkmarkText}>✓</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  playersList: {
    maxHeight: 300,
    marginBottom: 20,
  },
  playersListContent: {
    gap: 8,
  },
  playerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 12,
    padding: 12,
    gap: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedPlayerItem: {
    borderColor: COLORS.greenColor,
  },
  playerName: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimaryColor,
  },
  checkmark: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.greenColor,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
