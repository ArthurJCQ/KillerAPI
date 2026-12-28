import { useRouter, usePathname } from 'expo-router';
import { useEffect } from 'react';

import { type RoomStatus } from '../types/room';

import { useGetSession } from './use-get-session';

const ROOM_ROUTES = {
  PENDING: { segment: 'pending', pathname: '/room/[roomId]/pending' },
  IN_GAME: { segment: 'in-game', pathname: '/room/[roomId]/in-game' },
  ENDED: { segment: 'ended', pathname: '/room/[roomId]/ended' },
} as const satisfies Record<RoomStatus, object>;

export function useRoomRedirect() {
  const router = useRouter();
  const pathname = usePathname();
  const session = useGetSession();
  const roomId = session.data?.currentPlayer?.room?.id;
  const roomStatus = session.data?.currentPlayer?.room?.status;

  useEffect(() => {
    if (!roomId || !roomStatus) {
      return;
    }

    const roomRoute = ROOM_ROUTES[roomStatus];

    if (
      !pathname.includes(roomRoute.segment) &&
      !pathname.includes('onboarding')
    ) {
      router.replace({ pathname: roomRoute.pathname, params: { roomId } });
    }
  }, [roomId, roomStatus, router, pathname]);
}
