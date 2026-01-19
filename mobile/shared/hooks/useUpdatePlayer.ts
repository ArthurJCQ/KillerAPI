import { useMutation, useQueryClient } from '@tanstack/react-query';

import { PLAYER_ENDPOINT } from '@/constants/endpoints';
import { type Session } from '@/shared/types/session';
import { request } from '@/shared/utils/request';

import { SHOW_LOADING_WAIT_TIME } from '../../constants/timers';
import { type PlayerStatus } from '../types/player';
import { wait } from '../utils/wait';

interface PlayerUpdate {
  id: number;
  room: string;
  name: string;
  avatar: string;
  status: PlayerStatus;
  expoPushToken?: string;
}

export function useUpdatePlayer() {
  const queryClient = useQueryClient();

  const mutationFn = async (player: Partial<PlayerUpdate>) => {
    await wait(SHOW_LOADING_WAIT_TIME);

    return request<Session>({
      url: `${PLAYER_ENDPOINT}/${player.id}`,
      method: 'PATCH',
      requestInit: { body: JSON.stringify(player) },
    });
  };

  const onSuccess = () => {
    queryClient.invalidateQueries({ queryKey: ['session'] });
  };

  return useMutation({ mutationFn, onSuccess });
}
