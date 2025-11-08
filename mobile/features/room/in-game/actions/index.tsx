import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS } from '@/constants/theme';

import { useGetRoom } from '../../hooks/useGetRoom';
import { GuessKiller } from '../GuessKiller';
import { RequestKill } from '../RequestKill';

interface ActionsProps {
  roomId: string;
}

export function Actions({ roomId }: ActionsProps) {
  const insets = useSafeAreaInsets();
  const room = useGetRoom(roomId);

  const alivePlayers = room.data?.players.filter(
    (player) => player.status === 'ALIVE',
  );

  return (
    <View style={[styles.container, { marginBottom: insets.bottom + 10 }]}>
      <RequestKill />
      {alivePlayers && alivePlayers.length > 2 && (
        <GuessKiller alivePlayers={alivePlayers} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderTopWidth: 1,
    borderTopColor: COLORS.inputBorderColor,
    gap: 12,
  },
});
