import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "../stores/authStore";
import Dashboard from "../pages/Dashboard.vue";
import Admin from "../pages/Admin.vue";
import Login from "../pages/Login.vue";

const routes = [
  { path: "/", component: Dashboard, meta: { auth: true } },
  { path: "/admin", component: Admin, meta: { auth: true, admin: true } },
  { path: "/login", component: Login },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach(async (to) => {
  const authStore = useAuthStore();

  if (authStore.loading) {
    await new Promise((resolve) => {
      const unwatch = authStore.$subscribe((_, state) => {
        if (!state.loading) {
          unwatch();
          resolve();
        }
      });
    });
  }

  if (to.meta.auth && !authStore.user) return "/login";
  if (to.meta.admin && authStore.user?.role !== "admin") return "/";
  return true;
});

export default router;
