<script setup lang="ts">
import type { UserTaskResponse } from '~/schemas/task';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const props = defineProps<{ task: UserTaskResponse }>();
</script>

<template>
  <UCard
    class="cursor-pointer"
    variant="subtle"
    :title="task.title === '' ? 'Untitled' : task.title"
    :ui="{
      root: 'divide-none',
      header: 'text-lg',
      body: 'sm:py-0 py-0',
      footer: 'flex justify-end',
    }"
  >
    <UBadge
      variant="soft"
      color="neutral"
      :label="task.board.title === '' ? 'Untitled' : task.board.title"
    />

    <template #footer>
      <UBadge
        variant="subtle"
        size="lg"
        :color="task.status ? 'primary' : 'neutral'"
        :label="task.status ?? 'No status'"
      />
    </template>
  </UCard>
</template>
