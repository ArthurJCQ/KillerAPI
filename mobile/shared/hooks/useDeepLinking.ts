import * as Linking from 'expo-linking';
import { router } from 'expo-router';
import { useEffect, useRef } from 'react';

import { trackEvent } from '@/utils/analytics';

import { useGetSession } from './useGetSession';
import { useUpdatePlayer } from './useUpdatePlayer';

export function useDeepLinks() {
  const { data: session } = useGetSession();
  const updatePlayer = useUpdatePlayer();
  const hasSetupListeners = useRef(false);

  useEffect(() => {
    // Only setup listeners once session exists and hasn't been setup yet
    if (!session?.id || hasSetupListeners.current) {
      return;
    }

    hasSetupListeners.current = true;

    // Handle initial URL if app was opened from a deep link
    const handleInitialURL = async () => {
      const initialUrl = await Linking.getInitialURL();

      if (initialUrl) {
        handleDeepLink(initialUrl);
      }
    };

    // Handle deep links when app is already open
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

    // Handle join-room deep link: killerparty://join-room?code=ROOMCODE
    if (hostname === 'join-room' && queryParams?.code) {
      const roomCode = queryParams.code as string;

      // If user has a session, automatically join the room
      if (session?.id) {
        updatePlayer.mutate(
          { id: session.id, room: roomCode },
          {
            onSuccess: ({ room }) => {
              trackEvent.track('Deep Link - Room Joined - Success', {
                roomCode,
              });
              router.push(`/room/${room?.id}/pending`);
            },
            onError: () => {
              trackEvent.track('Deep Link - Room Join - Failed', { roomCode });
              router.push({
                pathname: '/join-room',
                params: { code: roomCode },
              });
            },
          },
        );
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
