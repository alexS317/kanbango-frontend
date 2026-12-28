import { Constants } from '~/constants/constants';
import type { AuthResponse, LoginRequest } from '~/schemas/auth';

export const useAuth = () => {
  const { $api } = useNuxtApp();
  const token = useCookie(Constants.AUTH_TOKEN, {
    maxAge: 60 * 60 * 24 * 7,
  });

  const login = async (request: LoginRequest) => {
    const response = await $api<{ data: AuthResponse }>('/login', {
      method: 'POST',
      body: request,
    });

    token.value = `${response.data.token_type} ${response.data.access_token}`;
  };

  const logout = async () => {
    await $api('/logout', {
      method: 'DELETE',
    });

    token.value = undefined;
  };

  const isLoggedIn = () => {
    return token.value !== undefined;
  };

  return {
    login,
    logout,
    isLoggedIn,
  };
};
