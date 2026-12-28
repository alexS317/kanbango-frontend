<script setup lang="ts">
import type { AuthFormField, FormSubmitEvent } from '@nuxt/ui';
import type { FetchError } from 'ofetch';
import type { RegisterRequest } from '~/schemas/auth';
import { RegisterSchema as schema } from '~/schemas/auth';

const toast = useToast();
const fields = ref<AuthFormField[]>([
  {
    name: 'name',
    type: 'text',
    label: 'Name',
    placeholder: 'Your name',
    required: true,
  },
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
  {
    name: 'password_confirmation',
    type: 'password',
    label: 'Confirm your password',
    required: true,
  },
]);

const validate = (state: Partial<RegisterRequest>) => {
  const errors = [];

  if (state.password !== state.password_confirmation) {
    errors.push({
      name: 'password_confirmation',
      message: 'Password and confirmation must match.',
    });
  }

  return errors;
};

const onRegister = async (event: FormSubmitEvent<RegisterRequest>) => {
  try {
    await useAuth().register(event.data);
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
    title="Create an account"
    :fields="fields"
    :schema="schema"
    :validate="validate"
    :submit="{ label: 'Sign up' }"
    @submit="onRegister"
  >
    <template #footer>
      <ULink to="/login">Already have an account? Log in here!</ULink>
    </template>
  </UAuthForm>
</template>
