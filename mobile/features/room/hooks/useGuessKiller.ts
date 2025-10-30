import { useMutation } from '@tanstack/react-query';

import { PLAYER_ENDPOINT } from '@/shared/constants/endpoints';
import { request } from '@/shared/utils/request';

interface GuessKillerPayload {
  playerId: number;
  guessedPlayerId: number;
}

export function useGuessKiller() {
  const mutationFn = ({ playerId, guessedPlayerId }: GuessKillerPayload) => {
    return request<void>({
      url: `${PLAYER_ENDPOINT}/${playerId}/guess-killer`,
      method: 'PATCH',
      requestInit: { body: JSON.stringify({ guessedPlayerId }) },
    });
  };

  return useMutation({
    mutationFn,
  });
}
