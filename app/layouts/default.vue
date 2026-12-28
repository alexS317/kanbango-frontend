<script setup lang="ts">
const logout = async () => {
  await useAuth().logout();
  await navigateTo('/login');
};
</script>

<template>
  <UDashboardGroup>
    <UDashboardSidebar collapsible :ui="{ root: 'w-fit' }">
      <template #header="{ collapsed }">
        <UIcon name="fluent-board-48-filled" class="text-martinique-600 size-10" />
        <h1 v-if="!collapsed" class="text-4xl font-bold">KanbanGo</h1>
      </template>

      <template #default="{ collapsed }">
        <nav v-if="!collapsed" class="flex flex-col gap-4">
          <BoardsList
            :heading="'My Boards'"
            :boards="[
              { title: 'Board 1', link: '/' },
              { title: 'Board 2', link: '/' },
            ]"
          />
          <BoardsList
            :heading="'Other Boards'"
            :boards="[
              { title: 'Board 3', link: '/' },
              { title: 'Board 4', link: '/' },
            ]"
          />
        </nav>
      </template>
    </UDashboardSidebar>

    <UDashboardPanel>
      <template #header>
        <UDashboardNavbar>
          <template #left>
            <UDashboardSidebarCollapse />
          </template>
          <template #right>
            <UColorModeButton />
            <UButton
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
