import type { UserTaskResponse } from '~/schemas/task';
import type { UserResponse } from '~/schemas/user';

export const useUser = () => {
  const { $api } = useNuxtApp();

  const getCurrentUser = async () => {
    const user = await $api<{ data: UserResponse }>('/user', { method: 'GET' });

    return user.data;
  };

  const getCurrentUserTasks = async () => {
    const tasks = await $api<{ data: UserTaskResponse[] }>('/user/tasks', { method: 'GET' });

    return tasks.data;
  };

  return {
    getCurrentUser,
    getCurrentUserTasks,
  };
};
