<script setup lang="ts">
import type { UserTaskResponse } from '~/schemas/task';

const userTasks = ref<UserTaskResponse[]>(await useUser().getCurrentUserTasks());

definePageMeta({
  middleware: 'auth',
});
</script>

<template>
  <div>
    <h1 class="mb-4 text-xl font-bold">My tasks</h1>
    <ul class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <li v-for="task in userTasks" :key="task.id">
        <UserTask :task="task"> </UserTask>
      </li>
    </ul>
  </div>
</template>
