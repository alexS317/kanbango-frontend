<script setup lang="ts">
import type { BoardCategoryResponse } from '~/schemas/board-category';
import type { TaskResponse } from '~/schemas/task';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const props = defineProps<{ category?: BoardCategoryResponse; tasks: TaskResponse[] }>();
</script>

<template>
  <div class="flex flex-col gap-2">
    <span></span>
    <h2 class="text-lg font-medium">
      {{ category === undefined ? 'No status' : (category.name ?? 'Untitled') }} ({{
        tasks.length
      }})
    </h2>
    <UScrollArea v-slot="{ item }" :items="tasks" orientation="vertical" :virtualize="{ gap: 16 }">
      <TaskCard :task="item" />
    </UScrollArea>
  </div>
</template>
