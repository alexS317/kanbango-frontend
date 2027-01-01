<script setup lang="ts">
import type { TaskResponse } from '~/schemas/task';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const props = withDefaults(
  defineProps<{
    task: TaskResponse;
    showAssigned?: boolean;
  }>(),
  { showAssigned: true },
);
</script>

<template>
  <UCard
    class="cursor-pointer"
    variant="subtle"
    :title="task.title ?? 'Untitled'"
    :ui="{
      root: 'divide-none',
      header: 'text-lg',
      body: 'sm:py-0 py-0',
      footer: 'flex ' + (task.due_date ? 'justify-between' : 'justify-end'),
    }"
  >
    <UBadge
      v-if="task.board"
      variant="soft"
      color="neutral"
      :label="task.board.title ?? 'Untitled'"
    />

    <UUser
      v-if="showAssigned"
      :name="task.assigned_to?.name ?? 'Not assigned'"
      :avatar="{
        loading: 'lazy',
        icon: 'fluent-person-48-filled',
      }"
    />

    <template #footer>
      <UBadge
        v-if="task.due_date"
        variant="subtle"
        :color="Date.parse(task.due_date) <= Date.now() ? 'error' : 'neutral'"
      >
        Due <NuxtTime :datetime="task.due_date" locale="en-US" date-style="medium" />
      </UBadge>

      <UBadge
        :style="{
          '--status-color': task.status?.color,
        }"
        :class="
          task.status?.color
            ? 'bg-(--status-color)/10 text-(--status-color) ring-(--status-color)/25'
            : ''
        "
        variant="subtle"
        size="lg"
        color="neutral"
        :label="task.status?.name ?? 'No status'"
      />
    </template>
  </UCard>
</template>
