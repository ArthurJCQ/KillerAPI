import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { COLORS } from '@/constants/theme';
import { m } from '@/paraglide/messages';
import { Button } from '@/shared/components/button';

import { useGetRoom } from '../hooks/use-get-room';

import { GameStatus } from './game-status';

interface RoomCodeProps {
  roomCode: string;
}

export function RoomCode({ roomCode }: RoomCodeProps) {
  const room = useGetRoom(roomCode);
  const getPlayerCount = () => {
    if (room.data?.players.length === 1) {
      return `${room.data?.players.length} ${m.common_player()}`;
    }

    return `${room.data?.players.length} ${m.common_players()}`;
  };

  const getMissionCount = () => {
    if (room.data?.missions.length === 1) {
      return `${room.data?.missions.length} ${m.common_mission()}`;
    }
    return `${room.data?.missions.length} ${m.common_missions()}`;
  };

  const handleSharePress = () => {
    router.push(`/room/${roomCode}/pending/share-room-code`);
  };

  return (
    <View>
      <Image
        source={require('./images/room-pending.png')}
        style={styles.image}
      />
      <Button
        color="secondary"
        onPress={handleSharePress}
        text={m.pending_room_room_code_share_button()}
      />
      <View style={styles.statsContainer}>
        <Text style={styles.statsText}>{getPlayerCount()}</Text>
        <Text style={styles.statsText}>{getMissionCount()}</Text>
      </View>
      <GameStatus roomId={roomCode} />
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    height: 200,
    width: 200,
    alignSelf: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 20,
    paddingBottom: 20,
  },
  statsText: {
    fontSize: 16,
    color: COLORS.textPrimaryColor,
    fontWeight: '500',
  },
});
