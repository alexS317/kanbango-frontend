import type { TaskResponse } from '~/schemas/task';

export const useTasks = () => {
  const { $api } = useNuxtApp();

  const getAllBoardTasks = async (boardId: number) => {
    const tasks = await $api<{ data: TaskResponse[] }>(`/boards/${boardId}/tasks`, {
      method: 'GET',
    });

    return tasks.data;
  };

  const getBoardTask = async (boardId: number, id: number) => {
    const task = await $api<{ data: TaskResponse }>(`/boards/${boardId}/tasks/${id}`, {
      method: 'GET',
    });

    return task.data;
  };

  return {
    getAllBoardTasks,
    getBoardTask,
  };
};
