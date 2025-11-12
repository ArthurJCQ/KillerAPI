import { useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';
import EventSource from 'react-native-sse';

import { useGetRoom } from '@/features/room/hooks/useGetRoom';

import { PLAYER_TOPIC, ROOM_TOPIC } from '../../constants/endpoints';

import { useGetSession } from './useGetSession';

export function useRoomEvents() {
  const { roomId } = useLocalSearchParams<{ roomId: string }>();
  const session = useGetSession();
  const room = useGetRoom(roomId);

  useEffect(() => {
    const roomEventSource = new EventSource(`${ROOM_TOPIC}/${roomId}`);

    roomEventSource.addEventListener('message', async (event) => {
      if (event.type === 'message' && event.data) {
        await Promise.allSettled([room.refetch(), session.refetch()]);
      }
    });

    return () => roomEventSource.close();
  }, [roomId, session.data?.id, room.refetch, session.refetch, room, session]);

  useEffect(() => {
    const playerEventSource = new EventSource(
      `${PLAYER_TOPIC}/${session.data?.id}`,
    );

    playerEventSource.addEventListener('message', (event) => {
      if (event.type === 'message' && event.data) {
        session.refetch();
      }
    });

    return () => playerEventSource.close();
  }, [session, session.data?.id, session.refetch]);
}
