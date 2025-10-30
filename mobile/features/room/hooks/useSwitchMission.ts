import { useMutation } from '@tanstack/react-query';

import { PLAYER_ENDPOINT } from '@/shared/constants/endpoints';
import { request } from '@/shared/utils/request';

export function useSwitchMission() {
  const mutationFn = (playerId: number) => {
    return request<void>({
      url: `${PLAYER_ENDPOINT}/${playerId}/switch-mission`,
      method: 'PATCH',
    });
  };

  return useMutation({
    mutationFn,
  });
}
