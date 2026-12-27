import { useMutation, useQueryClient } from '@tanstack/react-query';

import { PLAYER_ENDPOINT } from '@/constants/endpoints';
import { request } from '@/shared/utils/request';

interface GuessKillerPayload {
  guessedPlayerId: number;
  roomId: string;
  playerId?: number;
}

export function useGuessKiller() {
  const queryClient = useQueryClient();

  const mutationFn = ({ playerId, guessedPlayerId }: GuessKillerPayload) => {
    return request<void>({
      url: `${PLAYER_ENDPOINT}/${playerId}/guess-killer`,
      method: 'PATCH',
      requestInit: { body: JSON.stringify({ guessedPlayerId }) },
    });
  };

  const onSuccess = async (roomId: string) => {
    await queryClient.invalidateQueries({ queryKey: ['room', roomId] });
  };

  return useMutation({
    mutationFn,
    onSuccess: (_, { roomId }) => onSuccess(roomId),
  });
}
