import { useMutation, useQueryClient } from '@tanstack/react-query';

import { USER_ENDPOINT } from '@/constants/endpoints';
import { type Session } from '@/shared/types/session';
import { request } from '@/shared/utils/request';

import { SHOW_LOADING_WAIT_TIME } from '../../constants/timers';
import { wait } from '../utils/wait';

interface UserUpdate {
  name?: string;
  avatar?: string;
}

export function useUpdateUser() {
  const queryClient = useQueryClient();

  const mutationFn = async (user: UserUpdate) => {
    await wait(SHOW_LOADING_WAIT_TIME);

    return request<Session>({
      url: `${USER_ENDPOINT}/me`,
      method: 'PATCH',
      requestInit: { body: JSON.stringify(user) },
    });
  };

  const onSuccess = () => {
    queryClient.invalidateQueries({ queryKey: ['session'] });
  };

  return useMutation({ mutationFn, onSuccess });
}
