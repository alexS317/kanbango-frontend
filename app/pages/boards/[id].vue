<script setup lang="ts">
import { BoardMemberRole } from '~/constants/BoardMemberRole';
import type { BoardResponse } from '~/schemas/board';
import type { BoardCategoryResponse } from '~/schemas/board-category';
import type { TaskResponse } from '~/schemas/task';

const route = useRoute();

const board = ref<BoardResponse>(await useBoards().getBoard(+route.params.id!));
const boardCategories = ref<BoardCategoryResponse[]>(
  await useBoardCategories().getAllBoardCategories(+route.params.id!),
);
const boardTasks = ref<TaskResponse[]>(await useTasks().getAllBoardTasks(+route.params.id!));

definePageMeta({
  middleware: 'auth',
});
</script>

<template>
  <div class="flex h-full flex-col">
    <div class="flex items-start gap-2">
      <h1 class="mb-4 text-xl font-bold">{{ board.title ?? 'Untitled' }}</h1>
      <UBadge
        class="capitalize"
        variant="subtle"
        size="lg"
        :color="board.role === BoardMemberRole.OWNER ? 'secondary' : 'neutral'"
        :label="board.role"
      />
    </div>

    <ul class="flex grow flex-row gap-4 overflow-x-scroll">
      <li
        v-for="category in sortBy(boardCategories, 'position')"
        :key="category.id"
        class="min-w-75 flex-1"
      >
        <BoardCategory
          :category="category"
          :tasks="
            sortBy(
              boardTasks.filter(t => t.status?.id === category.id),
              'due_date',
            )
          "
        />
      </li>
      <li class="min-w-75 flex-1">
        <BoardCategory
          :tasks="
            sortBy(
              boardTasks.filter(t => t.status?.id === null),
              'due_date',
            )
          "
        />
      </li>
    </ul>
  </div>
</template>
