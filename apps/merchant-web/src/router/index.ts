import { createRouter, createWebHistory } from 'vue-router';

import { useMerchantStore } from '@/stores/useMerchantStore';

// 定义路由的 meta 类型
declare module 'vue-router' {
  interface RouteMeta {
    roles?: string[]; // 允许访问的商户类型列表
  }
}

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/Login/index.vue'),
    },
    {
      path: '/',
      component: () => import('@/layouts/MerchantLayout.vue'),
      children: [
        {
          path: '',
          name: 'Dashboard',
          component: () => import('@/views/Dashboard.vue'),
        },
        {
          path: 'tournament',
          name: 'Tournament',
          component: () => import('@/views/tournament/index.vue'),
        },
        {
          path: 'booking',
          name: 'Booking',
          component: () => import('@/views/Booking.vue'),
          meta: { roles: ['course', 'practice'] }, // 仅球场和练习场可访问
        },
        {
          path: 'crm',
          name: 'CRM',
          component: () => import('@/views/CRM.vue'),
          meta: { roles: ['course', 'practice'] }, // 仅球场和练习场可访问
        },
        {
          path: 'caddie',
          name: 'Caddie',
          component: () => import('@/views/Caddie.vue'),
        },
        {
          path: 'finance',
          name: 'Finance',
          component: () => import('@/views/Finance.vue'),
        },
      ],
    },
  ],
});

// 路由守卫：通过判断 Token 状态和角色权限控制访问
router.beforeEach((to, _from, next) => {
  const token = localStorage.getItem('token');

  if (to.name !== 'Login' && !token) {
    // 未登录且访问非登录页 -> 强制去登录
    next({ name: 'Login' });
    return;
  }

  if (to.name === 'Login' && token) {
    // 已登录且访问登录页 -> 直接去 Dashboard
    next({ name: 'Dashboard' });
    return;
  }

  // 检查路由权限
  const requiredRoles = to.meta?.roles;
  if (requiredRoles && requiredRoles.length > 0) {
    const merchantStore = useMerchantStore();
    const userRole = merchantStore.roleType;

    if (!requiredRoles.includes(userRole)) {
      // 无权访问，跳转到首页
      next({ name: 'Dashboard' });
      return;
    }
  }

  next();
});

export default router;
