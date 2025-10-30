import { useMutation } from '@tanstack/react-query';

import { PLAYER_ENDPOINT } from '@/shared/constants/endpoints';
import { request } from '@/shared/utils/request';

export function useSwitchMission() {
  const mutationFn = async (playerId: number) => {
    const mission = await request<void>({
      url: `${PLAYER_ENDPOINT}/${playerId}/switch-mission`,
      method: 'PATCH',
    });

    return mission;
  };

  return useMutation({
    mutationFn,
  });
}
