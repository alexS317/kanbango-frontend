<script setup lang="ts">
import type { BoardTaskResponse } from '~/schemas/task';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const props = defineProps<{ task: BoardTaskResponse }>();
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
    <UUser
      :name="task.assigned_to.name"
      :avatar="{
        loading: 'lazy',
        icon: 'fluent-person-48-filled',
      }"
    />

    <template #footer>
      <UBadge
        variant="subtle"
        size="lg"
        :color="task.status.id ? 'primary' : 'neutral'"
        :label="task.status.name ?? 'No status'"
      />
    </template>
  </UCard>
</template>
