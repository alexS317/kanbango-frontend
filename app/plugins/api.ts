import { Constants } from '~/constants/constants';

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig();
  const token = useCookie(Constants.AUTH_TOKEN);

  const api = $fetch.create({
    baseURL: config.public.apiBaseUrl,
    onRequest({ options }) {
      options.headers.set('Authorization', token.value ?? '');
    },
    onResponseError({ request, response }) {
      switch (response.status) {
        case 401:
          token.value = undefined;
          break;
        default:
          console.error(`${request} responded with ${response.status}.`);
          break;
      }
    },
  });

  return {
    provide: {
      api,
    },
  };
});
