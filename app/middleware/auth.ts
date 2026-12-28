export default defineNuxtRouteMiddleware(() => {
  if (!useAuth().isLoggedIn()) {
    return navigateTo('/login');
  }
});
