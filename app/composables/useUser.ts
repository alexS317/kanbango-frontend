import type { UserResponse } from '~/schemas/user';

export const useUser = () => {
  const { $api } = useNuxtApp();

  const getCurrentUser = async () => {
    const user = await $api<{ data: UserResponse }>('/user');

    return user;
  };

  return {
    getCurrentUser,
  };
};
