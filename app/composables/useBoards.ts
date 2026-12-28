import type { BoardResponse } from '~/schemas/board';

export const useBoards = () => {
  const { $api } = useNuxtApp();

  const getAllBoards = async () => {
    const boards = await $api<{ data: BoardResponse[] }>('/boards', { method: 'GET' });

    return boards.data;
  };

  const getBoard = async (id: number) => {
    const board = await $api<{ data: BoardResponse }>(`/boards/${id}`, { method: 'GET' });

    return board.data;
  };

  return {
    getAllBoards,
    getBoard,
  };
};
