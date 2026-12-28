<script setup lang="ts">
const user = await useUser().getCurrentUser();

definePageMeta({
  middleware: 'auth',
});
</script>

<template>
  <h1 v-if="user">Hello, {{ user.data.name }}!</h1>
</template>
