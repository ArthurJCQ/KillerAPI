import { useMutation } from '@tanstack/react-query';

import { PLAYER_ENDPOINT } from '@/constants/endpoints';
import { request } from '@/shared/utils/request';

export function useKillContest() {
  const mutationFn = (sessionId: number | undefined) => {
    return request<void>({
      url: `${PLAYER_ENDPOINT}/${sessionId}/kill-contest`,
      method: 'PATCH',
    });
  };

  return useMutation({ mutationFn });
}
