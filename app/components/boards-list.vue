<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui';
import type { BoardResponse } from '~/schemas/board';

const props = defineProps<{ heading: string; boards: BoardResponse[] }>();

const navItems = computed<NavigationMenuItem[]>(() => [
  {
    label: `${props.heading} (${props.boards.length})`,
    children: props.boards.map(board => ({
      icon: 'fluent-grid-kanban-20-filled',
      label: board.title ?? 'Untitled',
      to: `/boards/${board.id}`,
    })),
  },
]);
</script>

<template>
  <UNavigationMenu :ui="{ link: 'cursor-pointer' }" orientation="vertical" :items="navItems" />
</template>
