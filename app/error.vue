<script setup lang="ts">
import type { NuxtError } from '#app';

const props = defineProps({
  error: Object as () => NuxtError,
});

switch (props.error?.status) {
  case 401:
    await navigateTo('/login');
    break;

  default:
    break;
}

const handleError = () => clearError({ redirect: '/' });
</script>

<template>
  <UContainer class="flex min-h-screen flex-col items-center justify-center gap-2">
    <h2 class="text-xl">{{ error?.status }} - {{ error?.statusText }}</h2>
    <UButton class="cursor-pointer" @click="handleError">Back to homepage</UButton>
  </UContainer>
</template>
