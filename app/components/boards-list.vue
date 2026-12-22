<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui';

const props = defineProps<{ heading: string; boards: { title: string; link: string }[] }>();

const navItems = computed<NavigationMenuItem[]>(() => [
  {
    label: `${props.heading} (${props.boards.length})`,
    children: props.boards.map(board => ({
      icon: 'fluent-grid-kanban-20-filled',
      label: board.title,
      to: board.link,
    })),
  },
]);
</script>

<template>
  <UNavigationMenu orientation="vertical" :items="navItems" />
</template>
