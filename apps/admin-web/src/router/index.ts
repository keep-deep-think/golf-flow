import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  // ... existing config
  history: createWebHistory(),
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: () => import('../views/Login.vue'),
    },
    {
      path: '/',
      component: () => import('../layouts/AdminLayout.vue'),
      meta: { requiresAuth: true },
      children: [
        {
          path: '',
          name: 'Dashboard',
          component: () => import('../views/Dashboard.vue'),
        },
        {
          path: 'audit',
          name: 'Audit',
          component: () => import('../views/Audit.vue'),
        },
        {
          path: 'disputes',
          name: 'Disputes',
          component: () => import('../views/Disputes.vue'),
        },
        {
          path: 'finance',
          name: 'Finance',
          component: () => import('../views/Finance.vue'),
        },
        {
          path: 'settings',
          name: 'Settings',
          component: () => import('../views/Settings.vue'),
        },
      ],
    },
  ],
});

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('adminToken');
  if (to.meta.requiresAuth && !token) {
    next({ name: 'Login' });
  } else if (to.name === 'Login' && token) {
    next({ name: 'Audit' }); // 已登录跳转到商户审核页面
  } else {
    next();
  }
});

export default router;
