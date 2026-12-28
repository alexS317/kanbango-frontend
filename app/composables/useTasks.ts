import type { BoardTaskResponse } from '~/schemas/task';

export const useTasks = () => {
  const { $api } = useNuxtApp();

  const getAllBoardTasks = async (boardId: number) => {
    const tasks = await $api<{ data: BoardTaskResponse[] }>(`/boards/${boardId}/tasks`, {
      method: 'GET',
    });

    return tasks.data;
  };

  return {
    getAllBoardTasks,
  };
};
