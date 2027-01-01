import type { BoardCategoryResponse } from '~/schemas/board-category';

export const useBoardCategories = () => {
  const { $api } = useNuxtApp();

  const getAllBoardCategories = async (boardId: number) => {
    const categories = await $api<{ data: BoardCategoryResponse[] }>(
      `/boards/${boardId}/categories`,
      { method: 'GET' },
    );

    return categories.data;
  };

  const getBoardCategory = async (boardId: number, id: number) => {
    const category = await $api<{ data: BoardCategoryResponse }>(
      `/boards/${boardId}/categories/${id}`,
      { method: 'GET' },
    );

    return category.data;
  };

  return {
    getAllBoardCategories,
    getBoardCategory,
  };
};
