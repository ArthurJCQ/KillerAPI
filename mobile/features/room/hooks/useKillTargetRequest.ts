import { useMutation } from '@tanstack/react-query';

import { PLAYER_ENDPOINT } from '@/shared/constants/endpoints';
import { request } from '@/shared/utils/request';

export function useKillTargetRequest() {
  const mutationFn = (sessionId: number) => {
    return request<void>({
      url: `${PLAYER_ENDPOINT}/${sessionId}/kill-target-request`,
      method: 'PATCH',
    });
  };

  return useMutation({ mutationFn });
}
