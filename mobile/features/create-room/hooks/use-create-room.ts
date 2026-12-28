import { useMutation } from '@tanstack/react-query';

import { ROOM_ENDPOINT } from '@/constants/endpoints';
import { type Room } from '@/shared/types/room';
import { request } from '@/shared/utils/request';

interface CreateRoomParams {
  isGameMastered: boolean;
}

export function useCreateRoom() {
  const mutationFn = ({ isGameMastered }: CreateRoomParams) => {
    return request<Room>({
      url: ROOM_ENDPOINT,
      method: 'POST',
      requestInit: { body: JSON.stringify({ isGameMastered }) },
    });
  };

  return useMutation({ mutationFn });
}
