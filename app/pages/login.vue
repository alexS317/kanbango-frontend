<script setup lang="ts">
import type { AuthFormField, FormSubmitEvent } from '@nuxt/ui';
import type { FetchError } from 'ofetch';
import type { LoginRequest } from '~/schemas/auth';
import { LoginSchema as schema } from '~/schemas/auth';

const toast = useToast();
const fields = ref<AuthFormField[]>([
  {
    name: 'email',
    type: 'email',
    label: 'Email',
    placeholder: 'name@example.com',
    required: true,
  },
  {
    name: 'password',
    type: 'password',
    label: 'Password',
    required: true,
  },
]);

const onLogin = async (event: FormSubmitEvent<LoginRequest>) => {
  try {
    await useAuth().login(event.data);
    await navigateTo('/');
  } catch (error) {
    const fetchError = error as FetchError;
    toast.add({ title: fetchError.data.message as string, color: 'error' });
  }
};

definePageMeta({
  layout: 'auth',
  middleware: 'guest',
});
</script>

<template>
  <UAuthForm
    title="Log in"
    :fields="fields"
    :schema="schema"
    :submit="{ label: 'Log in' }"
    @submit="onLogin"
  >
    <template #footer>
      <ULink to="/register">Don't have an account yet? Create one here!</ULink>
    </template>
  </UAuthForm>
</template>
