<script setup lang="ts">
import { BoardMemberRole } from '~/constants/BoardMemberRole';
import type { BoardResponse } from '~/schemas/board';
import type { BoardTaskResponse } from '~/schemas/task';

const route = useRoute();

const board = ref<BoardResponse>(await useBoards().getBoard(+route.params.id!));
const boardTasks = ref<BoardTaskResponse[]>(await useTasks().getAllBoardTasks(+route.params.id!));
</script>

<template>
  <div>
    <div class="flex items-start gap-2">
      <h1 class="mb-4 text-xl font-bold">{{ board.title }}</h1>
      <UBadge
        class="capitalize"
        variant="subtle"
        size="lg"
        :color="board.role === BoardMemberRole.OWNER ? 'secondary' : 'neutral'"
        :label="board.role"
      />
    </div>

    <ul class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <li v-for="task in boardTasks" :key="task.id">
        <BoardTask :task="task"></BoardTask>
      </li>
    </ul>
  </div>
</template>
