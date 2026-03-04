import { computed, ref, watch } from 'vue';

import { defineStore } from 'pinia';

// 商户类型枚举（与后端对应）
export type MerchantType = 'COURSE' | 'EVENT' | 'PRACTICE';

export interface MerchantInfo {
  id: number;
  name: string;
  type: MerchantType;
}

export interface UserInfo {
  id: number;
  phone: string;
  username?: string;
  roles: string[];
}

const STORAGE_KEY = 'merchant_auth';

export const useMerchantStore = defineStore('merchant', () => {
  // 从 localStorage 恢复状态
  const savedData = localStorage.getItem(STORAGE_KEY);
  const initialData = savedData ? JSON.parse(savedData) : null;

  const userInfo = ref<UserInfo | null>(initialData?.userInfo || null);
  const merchantInfo = ref<MerchantInfo | null>(initialData?.merchantInfo || null);

  // 计算属性：角色类型（兼容旧代码）
  const roleType = computed(() => {
    if (!merchantInfo.value) return 'course';
    return merchantInfo.value.type.toLowerCase() as 'course' | 'event' | 'practice';
  });

  // 是否已登录
  const isLoggedIn = computed(() => !!userInfo.value);

  // 设置登录信息
  function setAuthInfo(user: UserInfo, merchant: MerchantInfo | null) {
    userInfo.value = user;
    merchantInfo.value = merchant;
  }

  // 清除登录信息
  function clearAuthInfo() {
    userInfo.value = null;
    merchantInfo.value = null;
    localStorage.removeItem(STORAGE_KEY);
  }

  // 监听变化并持久化
  watch(
    [userInfo, merchantInfo],
    ([user, merchant]) => {
      if (user) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ userInfo: user, merchantInfo: merchant }));
      }
    },
    { deep: true }
  );

  return {
    userInfo,
    merchantInfo,
    roleType,
    isLoggedIn,
    setAuthInfo,
    clearAuthInfo,
  };
});
