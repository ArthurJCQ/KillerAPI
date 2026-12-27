import { useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';
import EventSource from 'react-native-sse';

import { useGetRoom } from '@/features/room/hooks/use-get-room';

import { PLAYER_TOPIC, ROOM_TOPIC } from '../../constants/endpoints';
import { type Room } from '../types/room';

import { useGetSession } from './use-get-session';

export function useRoomEvents() {
  const { roomId } = useLocalSearchParams<{ roomId: string }>();
  const session = useGetSession();
  const room = useGetRoom(roomId);

  useEffect(() => {
    const roomEventSource = new EventSource(`${ROOM_TOPIC}/${roomId}`);

    roomEventSource.addEventListener('message', async (event) => {
      if (event.type === 'message' && event.data) {
        const roomInfos: Room = JSON.parse(event.data);

        const isPlayerInRoom = roomInfos.players.some(
          ({ id }) => id === session.data?.currentPlayer?.id,
        );

        if (isPlayerInRoom) {
          room.refetch().then(() => {
            session.refetch();
          });
        } else {
          session.refetch();
        }
      }
    });

    return () => roomEventSource.close();
  }, [
    roomId,
    session.data?.currentPlayer?.id,
    room.refetch,
    session.refetch,
    room,
    session,
  ]);

  useEffect(() => {
    const playerEventSource = new EventSource(
      `${PLAYER_TOPIC}/${session.data?.currentPlayer?.id}`,
    );

    playerEventSource.addEventListener('message', (event) => {
      if (event.type === 'message' && event.data) {
        session.refetch();
      }
    });

    return () => playerEventSource.close();
  }, [session, session.data?.id, session.refetch]);
}
