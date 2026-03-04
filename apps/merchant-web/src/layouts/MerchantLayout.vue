<template>
  <Layout style="min-height: 100vh">
    <LayoutSider v-model:collapsed="collapsed" collapsible theme="dark" :style="{ background: '#1B4332' }">
      <div class="logo">
        <span v-if="!collapsed">GolfFlow 商户</span>
        <span v-else>GF</span>
      </div>

      <Menu v-model:selectedKeys="selectedKeys" theme="dark" mode="inline" :style="{ background: 'transparent' }" @click="({ key }) => handleMenuClick(key as string)">
        <MenuItem v-for="item in filteredMenuItems" :key="item.key">
          <component :is="item.icon" />
          <span>{{ item.label }}</span>
        </MenuItem>
      </Menu>
    </LayoutSider>
    <Layout>
      <LayoutHeader style="background: #fff; padding: 0 24px; display: flex; align-items: center; justify-content: space-between">
        <h2>GolfFlow 商户平台</h2>
        <div class="header-right">
          <Dropdown>
            <div class="user-profile">
              <Avatar :size="32" style="background-color: var(--color-primary)">
                <template #icon><UserOutlined /></template>
              </Avatar>
              <span class="user-name">{{ merchantInfo?.name || '未知商户' }}</span>
            </div>
            <template #overlay>
              <Menu>
                <MenuItem @click="passVisible = true"> <LockOutlined /> 修改密码 </MenuItem>
                <Menu.Divider />
                <MenuItem danger @click="handleLogout"> <LogoutOutlined /> 退出登录 </MenuItem>
              </Menu>
            </template>
          </Dropdown>
        </div>
      </LayoutHeader>

      <!-- 修改密码 Modal -->
      <Modal v-model:open="passVisible" title="修改登录密码" @ok="handlePassSubmit" :confirmLoading="passLoading">
        <Form layout="vertical">
          <Form.Item label="原密码">
            <Input.Password v-model:value="passForm.oldPass" placeholder="请输入当前密码" />
          </Form.Item>
          <Form.Item label="新密码">
            <Input.Password v-model:value="passForm.newPass" placeholder="不少于6位" />
          </Form.Item>
          <Form.Item label="确认新密码">
            <Input.Password v-model:value="passForm.confirmPass" placeholder="请再次输入新密码" />
          </Form.Item>
        </Form>
      </Modal>
      <LayoutContent style="margin: 24px; padding: 24px; background: #fff; border-radius: 8px">
        <RouterView />
      </LayoutContent>
    </Layout>
  </Layout>
</template>

<script setup lang="ts">
  import { computed, ref } from 'vue';
  import { useRouter } from 'vue-router';

  import { CalendarOutlined, DashboardOutlined, DollarOutlined, LockOutlined, LogoutOutlined, TeamOutlined, TrophyOutlined, UserOutlined } from '@ant-design/icons-vue';
  import { Avatar, Dropdown, Form, Input, Layout, LayoutContent, LayoutHeader, LayoutSider, Menu, MenuItem, Modal, message } from 'ant-design-vue';
  import { storeToRefs } from 'pinia';

  import { changePassword as apiChangePassword } from '@/api/auth';
  import { useMerchantStore } from '@/stores/useMerchantStore';

  const router = useRouter();
  const collapsed = ref(false);
  const selectedKeys = ref(['dashboard']);

  const merchantStore = useMerchantStore();
  // Use storeToRefs to keep reactivity
  const { roleType, merchantInfo } = storeToRefs(merchantStore);

  const menuItems = [
    { key: 'dashboard', icon: DashboardOutlined, label: '数据概览', path: '/' },
    { key: 'tournament', icon: TrophyOutlined, label: '赛事管理', path: '/tournament' },
    { key: 'booking', icon: CalendarOutlined, label: '预订管理', path: '/booking', courseOnly: true },
    { key: 'crm', icon: TeamOutlined, label: '会员管理', path: '/crm', courseOnly: true },
    { key: 'caddie', icon: UserOutlined, label: '球童管理', path: '/caddie' },
    { key: 'finance', icon: DollarOutlined, label: '财务中心', path: '/finance' },
  ];

  const filteredMenuItems = computed(() => {
    if (roleType.value === 'event') {
      return menuItems.filter((item) => !item.courseOnly);
    }
    return menuItems;
  });

  function handleMenuClick(key: string) {
    const item = menuItems.find((i) => i.key === key);
    if (item) {
      router.push(item.path);
    }
  }

  // --- 退出登录 ---
  const handleLogout = () => {
    Modal.confirm({
      title: '提示',
      content: '确定要退出登录吗？',
      okText: '确定',
      cancelText: '取消',
      onOk: () => {
        localStorage.removeItem('token');
        merchantStore.clearAuthInfo();
        message.success('已安全退出');
        router.push('/login');
      },
    });
  };

  // --- 修改密码 ---
  const passVisible = ref(false);
  const passLoading = ref(false);
  const passForm = ref({ oldPass: '', newPass: '', confirmPass: '' });

  const handlePassSubmit = async () => {
    if (passForm.value.newPass !== passForm.value.confirmPass) {
      return message.warning('两次输入的新密码不一致');
    }
    if (passForm.value.newPass.length < 6) {
      return message.warning('新密码长度不能少于6位');
    }

    passLoading.value = true;
    try {
      await apiChangePassword({
        oldPass: passForm.value.oldPass,
        newPass: passForm.value.newPass,
      });
      message.success('密码修改成功，请重新登录');
      passVisible.value = false;
      localStorage.removeItem('token');
      router.push('/login');
    } finally {
      passLoading.value = false;
    }
  };
</script>

<style scoped>
  .logo {
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 18px;
    font-weight: bold;
    background: rgba(255, 255, 255, 0.1);
  }

  .role-switch {
    padding: 12px;
  }

  .header-right {
    display: flex;
    align-items: center;
  }

  .user-profile {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    padding: 4px 8px;
    border-radius: 8px;
    transition: background 0.2s;
  }

  .user-profile:hover {
    background: #f8fafc;
  }

  .user-name {
    font-weight: 600;
    color: #334155;
    font-size: 14px;
  }
</style>
