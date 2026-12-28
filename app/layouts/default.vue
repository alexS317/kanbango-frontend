<script setup lang="ts">
import type { BoardResponse } from '~/schemas/board';
import { BoardMemberRole } from '~/constants/BoardMemberRole';

const boards = ref<BoardResponse[]>(await useBoards().getAllBoards());
const myBoards = computed(() => boards.value.filter(b => b.role === BoardMemberRole.OWNER));
const otherBoards = computed(() => boards.value.filter(b => b.role !== BoardMemberRole.OWNER));

const logout = async () => {
  await useAuth().logout();
  await navigateTo('/login');
};
</script>

<template>
  <UDashboardGroup>
    <UDashboardSidebar collapsible :ui="{ root: 'w-fit' }">
      <template #header="{ collapsed }">
        <ULink class="flex gap-1" to="/">
          <UIcon name="fluent-board-48-filled" class="text-martinique-600 size-10" />
          <h1 v-if="!collapsed" class="text-default text-4xl font-bold">KanbanGo</h1>
        </ULink>
      </template>

      <template #default="{ collapsed }">
        <nav v-if="!collapsed" class="flex flex-col gap-4">
          <BoardsList :heading="'My Boards'" :boards="myBoards" />
          <BoardsList :heading="'Other Boards'" :boards="otherBoards" />
        </nav>
      </template>
    </UDashboardSidebar>

    <UDashboardPanel>
      <template #header>
        <UDashboardNavbar>
          <template #left>
            <UDashboardSidebarCollapse class="cursor-pointer" />
          </template>
          <template #right>
            <UColorModeButton class="cursor-pointer" />
            <UButton
              class="cursor-pointer"
              icon="fluent-arrow-exit-48-filled"
              color="neutral"
              variant="ghost"
              @click="logout()"
            />
          </template>
        </UDashboardNavbar>
      </template>

      <template #body>
        <slot />
      </template>
    </UDashboardPanel>
  </UDashboardGroup>
</template>
