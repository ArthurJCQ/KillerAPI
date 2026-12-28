import { Text, TouchableOpacity, View } from 'react-native';

import { type Player } from '@/shared/types/player';

import { styles } from './player-list.styles';

interface PlayerListItemProps {
  player: Player;
  isSelected: boolean;
  onPress: () => void;
}

export function PlayerListItem({
  player,
  isSelected,
  onPress,
}: PlayerListItemProps) {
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
