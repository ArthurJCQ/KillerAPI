import { useMutation, useQueryClient } from '@tanstack/react-query';

import { PLAYER_ENDPOINT } from '@/shared/constants/endpoints';
import { SHOW_LOADING_WAIT_TIME } from '@/shared/constants/timers';
import { type Session } from '@/shared/types/session';
import { request } from '@/shared/utils/request';
import { tokenManager } from '@/shared/utils/tokenManager';
import { wait } from '@/shared/utils/wait';

interface CreatePlayerParams {
  name: string;
  avatar: string;
  expoPushToken?: string;
}

export function useCreatePlayer() {
  const queryClient = useQueryClient();

  const mutationFn = async ({
    name,
    avatar,
    expoPushToken,
  }: CreatePlayerParams) => {
    await wait(SHOW_LOADING_WAIT_TIME);

    return request<Session>({
      url: PLAYER_ENDPOINT,
      method: 'POST',
      requestInit: { body: JSON.stringify({ name, avatar, expoPushToken }) },
    });
  };

  const onSuccess = async (session: Session) => {
    // Store both access token and refresh token
    await tokenManager.setTokens(session.token, session.refreshToken);

    queryClient.invalidateQueries({ queryKey: ['session'] });
  };

  return useMutation({
    mutationFn,
    onSuccess,
  });
}
