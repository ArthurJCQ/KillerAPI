import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS } from '@/constants/theme';

import { useGetRoom } from '../../hooks/use-get-room';
import { GuessKiller } from '../guess-killer';
import { RequestKill } from '../request-kill';

interface ActionsProps {
  roomId: string;
}

export function Actions({ roomId }: ActionsProps) {
  const insets = useSafeAreaInsets();
  const room = useGetRoom(roomId);

  const alivePlayers = room.data?.players.filter(
    (player) => player.status === 'ALIVE',
  );

  const shouldShowGuessKiller = alivePlayers && alivePlayers.length > 2;

  return (
    <View style={[styles.container, { marginBottom: insets.bottom + 10 }]}>
      <RequestKill />
      {shouldShowGuessKiller && (
        <GuessKiller alivePlayers={alivePlayers} roomId={roomId} />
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
