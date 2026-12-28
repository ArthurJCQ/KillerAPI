import { useMutation, useQueryClient } from '@tanstack/react-query';

import { USER_ENDPOINT } from '@/constants/endpoints';
import { type UserCreated } from '@/shared/types/user';
import { request } from '@/shared/utils/request';
import { tokenManager } from '@/shared/utils/token-manager';

interface CreateUserParams {
  name: string;
  avatar: string;
  expoPushToken?: string;
}

export function useCreateUser() {
  const queryClient = useQueryClient();

  const mutationFn = ({ name, avatar, expoPushToken }: CreateUserParams) => {
    return request<UserCreated>({
      url: USER_ENDPOINT,
      method: 'POST',
      requestInit: { body: JSON.stringify({ name, avatar, expoPushToken }) },
    });
  };

  const onSuccess = async ({ token, refreshToken }: UserCreated) => {
    await tokenManager.setTokens({ accessToken: token, refreshToken });
    queryClient.invalidateQueries({ queryKey: ['session'] });
  };

  return useMutation({
    mutationFn,
    onSuccess,
  });
}
