import { useTranslation } from '@miskoune/translate';
import * as Clipboard from 'expo-clipboard';
import { Image } from 'expo-image';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

import { COLORS } from '@/constants/theme';

import { useGetRoom } from '../hooks/useGetRoom';

import { GameStatus } from './GameStatus';

interface RoomCodeProps {
  roomCode: string;
}

export function RoomCode({ roomCode }: RoomCodeProps) {
  const room = useGetRoom(roomCode);
  const { t } = useTranslation();

  const getPlayerCount = () => {
    if (room.data?.players.length === 1) {
      return `${room.data?.players.length} ${t('common.player')}`;
    }

    return `${room.data?.players.length} ${t('common.players')}`;
  };

  const getMissionCount = () => {
    if (room.data?.missions.length === 1) {
      return `${room.data?.missions.length} ${t('common.mission')}`;
    }
    return `${room.data?.missions.length} ${t('common.missions')}`;
  };

  const handleRoomCodePress = async () => {
    await Clipboard.setStringAsync(roomCode);
    Alert.alert(
      t('pending_room.room_code.copied'),
      t('pending_room.room_code.copied_message', { roomCode }),
    );
  };

  return (
    <View>
      <Image
        source={require('./images/room-pending.png')}
        style={styles.image}
      />
      <Pressable
        style={({ pressed }) => [
          styles.roomCode,
          pressed && styles.roomCodePressed,
        ]}
        onPress={handleRoomCodePress}
      >
        <Text style={styles.roomCode}>
          {t('pending_room.room_code.info', { roomCode })}
        </Text>
      </Pressable>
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
  roomCode: {
    fontSize: 16,
    color: COLORS.textSecondaryColor,
    textAlign: 'center',
    marginBottom: 10,
  },
  roomCodePressed: {
    opacity: 0.5,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: COLORS.inputBorderColor,
    paddingTop: 15,
    paddingBottom: 20,
  },
  statsText: {
    fontSize: 16,
    color: COLORS.textPrimaryColor,
    fontWeight: '500',
  },
});
