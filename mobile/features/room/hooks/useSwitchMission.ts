import { useMutation, useQueryClient } from '@tanstack/react-query';

import { PLAYER_ENDPOINT } from '@/constants/endpoints';
import { request } from '@/shared/utils/request';

export function useSwitchMission(roomId: string) {
  const queryClient = useQueryClient();

  const mutationFn = (playerId: number) => {
    return request<void>({
      url: `${PLAYER_ENDPOINT}/${playerId}/switch-mission`,
      method: 'PATCH',
    });
  };

  const onSuccess = () => {
    queryClient.invalidateQueries({ queryKey: ['room', roomId] });
  };

  return useMutation({ mutationFn, onSuccess });
}
