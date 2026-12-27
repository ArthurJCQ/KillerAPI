import { useLocalSearchParams } from 'expo-router';
import { View, Text, StyleSheet } from 'react-native';

import { COLORS } from '@/constants/theme';
import { useTranslation } from '@/locales/translate';
import { useGetSession } from '@/shared/hooks/use-get-session';
import { type Player } from '@/shared/types/player';

import { useGetRoom } from '../../hooks/use-get-room';

import { Line } from './line';

interface PlayerListProps {
  blurred?: boolean;
}

export function PlayerList({ blurred = false }: PlayerListProps) {
  const { roomId } = useLocalSearchParams<{ roomId: string }>();
  const room = useGetRoom(roomId);
  const session = useGetSession();
  const { t } = useTranslation();

  const players =
    room.data?.players
      .filter((player) => player.id !== session.data?.currentPlayer?.id)
      .sort((a, b) => (b.points ?? 0) - (a.points ?? 0)) || [];

  if (!players.length) {
    return null;
  }

  return (
    <View style={styles.playersSection}>
      <View style={styles.playersContainer}>
        <Text style={styles.playersTitle}>
          {t('in_game.player_list.title')}
        </Text>
        {players.map((player: Player) => (
          <Line key={player.id} player={player} blurred={blurred} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  playersSection: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  playersContainer: {
    gap: 12,
  },
  playersTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimaryColor,
    marginBottom: 10,
  },
});
