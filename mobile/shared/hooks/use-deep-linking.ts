import * as Linking from 'expo-linking';
import { router } from 'expo-router';
import { useEffect, useRef } from 'react';

import { useJoinRoom } from '@/features/join-room/hooks/use-join-room';
import { trackEvent } from '@/utils/analytics';

import { useGetSession } from './use-get-session';

export function useDeepLinks() {
  const { data: session } = useGetSession();

  const joinRoom = useJoinRoom();
  const hasSetupListeners = useRef(false);

  useEffect(() => {
    if (!session?.id || hasSetupListeners.current) {
      return;
    }

    hasSetupListeners.current = true;

    const handleInitialURL = async () => {
      const initialUrl = await Linking.getInitialURL();

      if (initialUrl) {
        handleDeepLink(initialUrl);
      }
    };

    const subscription = Linking.addEventListener('url', ({ url }) => {
      handleDeepLink(url);
    });

    handleInitialURL();

    return () => {
      subscription.remove();
    };
  }, [session?.id]);

  const handleDeepLink = (url: string) => {
    const { hostname, queryParams } = Linking.parse(url);

    if (hostname === 'join-room' && typeof queryParams?.code === 'string') {
      const roomCode = queryParams.code;

      if (session?.id) {
        joinRoom.mutate(roomCode, {
          onSuccess: () => {
            trackEvent.track('Deep Link - Room Joined - Success', {
              roomCode,
            });
            router.push(`/room/${roomCode}/pending`);
          },
          onError: () => {
            trackEvent.track('Deep Link - Room Join - Failed', { roomCode });
            router.push({
              pathname: '/join-room',
              params: { code: roomCode },
            });
          },
        });
      } else {
        trackEvent.track('Deep Link - Room Join - No Session', { roomCode });

        router.push({
          pathname: '/',
          params: { code: roomCode },
        });
      }
    }
  };
}
