<template>
  <UContainer class="flex min-h-screen items-center justify-center">
    <UPageCard class="flex-1 md:max-w-xl">
      <slot />
    </UPageCard>
  </UContainer>
</template>

<style>
button {
  cursor: pointer;
}
</style>
