import { useMutation } from '@tanstack/react-query';

import { USER_ENDPOINT } from '@/constants/endpoints';
import { request } from '@/shared/utils/request';

export function useJoinRoom() {
  const mutationFn = (roomCode: string) => {
    return request<void>({
      url: `${USER_ENDPOINT}`,
      method: 'PATCH',
      requestInit: { body: JSON.stringify({ room: roomCode }) },
    });
  };

  return useMutation({ mutationFn });
}
