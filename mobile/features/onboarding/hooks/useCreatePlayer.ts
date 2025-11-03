import { useMutation, useQueryClient } from '@tanstack/react-query';

import { PLAYER_ENDPOINT } from '@/constants/endpoints';
import { type Session } from '@/shared/types/session';
import { request } from '@/shared/utils/request';
import { tokenManager } from '@/shared/utils/tokenManager';

interface CreatePlayerParams {
  name: string;
  avatar: string;
  expoPushToken?: string;
}

export function useCreatePlayer() {
  const queryClient = useQueryClient();

  const mutationFn = ({ name, avatar, expoPushToken }: CreatePlayerParams) => {
    return request<Session>({
      url: PLAYER_ENDPOINT,
      method: 'POST',
      requestInit: { body: JSON.stringify({ name, avatar, expoPushToken }) },
    });
  };

  const onSuccess = async ({ token, refreshToken }: Session) => {
    await tokenManager.setTokens({ accessToken: token, refreshToken });
    queryClient.invalidateQueries({ queryKey: ['session'] });
  };

  return useMutation({
    mutationFn,
    onSuccess,
  });
}
