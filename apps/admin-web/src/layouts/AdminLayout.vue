<template>
  <Layout style="min-height: 100vh; min-width: 1200px">
    <LayoutSider v-model:collapsed="collapsed" collapsible theme="dark">
      <div class="logo">
        <span v-if="!collapsed">GolfFlow Admin</span>
        <span v-else>GF</span>
      </div>
      <Menu :selectedKeys="selectedKeys" theme="dark" mode="inline" @click="({ key }) => handleMenuClick(key as string)">
        <MenuItem v-for="item in menuItems" :key="item.key">
          <component :is="item.icon" />
          <span>{{ item.label }}</span>
        </MenuItem>
      </Menu>
    </LayoutSider>
    <Layout>
      <LayoutHeader
        style="background: #fff; padding: 0 24px; display: flex; align-items: center; justify-content: space-between; box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08); z-index: 1"
      >
        <h2 style="margin: 0; font-size: 18px; font-weight: 600">GolfFlow 管理后台</h2>

        <div class="header-right" style="position: relative; z-index: 100">
          <Dropdown placement="bottomRight" :getPopupContainer="(triggerNode) => triggerNode.parentNode">
            <div class="user-profile" style="cursor: pointer; display: flex; align-items: center; gap: 8px">
              <Avatar style="background-color: #1e293b">
                <template #icon><UserOutlined /></template>
              </Avatar>
              <span style="font-weight: 500">超级管理员</span>
            </div>
            <template #overlay>
              <a-menu style="min-width: 140px">
                <a-menu-item key="pwd" @click="showPwdModal">
                  <div style="display: flex; align-items: center; gap: 10px; padding: 4px 0">
                    <KeyOutlined />
                    <span>修改密码</span>
                  </div>
                </a-menu-item>
                <a-menu-divider />
                <a-menu-item key="logout" danger @click="handleLogout">
                  <div style="display: flex; align-items: center; gap: 10px; padding: 4px 0">
                    <LogoutOutlined />
                    <span>退出登录</span>
                  </div>
                </a-menu-item>
              </a-menu>
            </template>
          </Dropdown>
        </div>
      </LayoutHeader>
      <LayoutContent style="margin: 24px; padding: 24px; background: #fff; border-radius: 8px; min-height: 280px">
        <RouterView />
      </LayoutContent>
    </Layout>

    <!-- 修改密码弹窗 -->
    <Modal v-model:open="pwdModalVisible" title="修改管理员密码" :confirmLoading="pwdLoading" ok-text="确认修改" cancel-text="取消" @ok="handlePwdSubmit">
      <div style="padding: 10px 0">
        <a-form layout="vertical">
          <a-form-item label="当前密码" required style="margin-bottom: 24px">
            <a-input-password v-model:value="pwdForm.oldPass" placeholder="请输入当前旧密码" size="large" />
          </a-form-item>
          <a-form-item label="新密码" required style="margin-bottom: 24px">
            <a-input-password v-model:value="pwdForm.newPass" placeholder="请输入 6 位以上新密码" size="large" />
          </a-form-item>
          <a-form-item label="确认新密码" required style="margin-bottom: 8px">
            <a-input-password v-model:value="pwdForm.confirmPass" placeholder="请再次输入新密码" size="large" />
          </a-form-item>
        </a-form>
      </div>
    </Modal>
  </Layout>
</template>

<script setup lang="ts">
  import { computed, reactive, ref } from 'vue';
  import { useRoute, useRouter } from 'vue-router';

  import { AuditOutlined, DashboardOutlined, DollarOutlined, ExclamationCircleOutlined, KeyOutlined, LogoutOutlined, SettingOutlined, UserOutlined } from '@ant-design/icons-vue';
  import { Avatar, Dropdown, Layout, LayoutContent, LayoutHeader, LayoutSider, Menu, MenuItem, Modal, message } from 'ant-design-vue';

  import { changePassword } from '@/api/auth';

  const router = useRouter();
  const route = useRoute();
  const collapsed = ref(false);

  // 调整菜单顺序，将商户审核置于首位
  const menuItems = [
    { key: 'audit', icon: AuditOutlined, label: '商户审核', path: '/audit' },
    { key: 'dashboard', icon: DashboardOutlined, label: '数据概览', path: '/' },
    { key: 'disputes', icon: ExclamationCircleOutlined, label: '纠纷处理', path: '/disputes' },
    { key: 'finance', icon: DollarOutlined, label: '财务管理', path: '/finance' },
    { key: 'settings', icon: SettingOutlined, label: '系统配置', path: '/settings' },
  ];

  const selectedKeys = computed(() => {
    const item = menuItems.find((i) => i.path === route.path) || menuItems[1]; // 默认数据概览
    return [item.key];
  });

  function handleMenuClick(key: string) {
    const item = menuItems.find((i) => i.key === key);
    if (item) {
      router.push(item.path);
    }
  }

  function handleLogout() {
    Modal.confirm({
      title: '确认退出',
      content: '您确定要退出 GolfFlow 管理系统吗？',
      onOk() {
        localStorage.removeItem('adminToken');
        message.success('已安全退出');
        router.push('/login');
      },
    });
  }

  // 修改密码相关逻辑
  const pwdModalVisible = ref(false);
  const pwdLoading = ref(false);
  const pwdForm = reactive({
    oldPass: '',
    newPass: '',
    confirmPass: '',
  });

  function showPwdModal() {
    pwdForm.oldPass = '';
    pwdForm.newPass = '';
    pwdForm.confirmPass = '';
    pwdModalVisible.value = true;
  }

  async function handlePwdSubmit() {
    if (!pwdForm.oldPass || !pwdForm.newPass) {
      return message.warning('请填写完整的密码信息');
    }
    if (pwdForm.newPass !== pwdForm.confirmPass) {
      return message.warning('两次输入的新密码不一致');
    }
    if (pwdForm.newPass.length < 6) {
      return message.warning('新密码长度不能少于 6 位');
    }

    try {
      pwdLoading.value = true;
      const res: any = await changePassword(pwdForm.oldPass, pwdForm.newPass);
      if (res.code === 0) {
        message.success('密码修改成功，请重新登录');
        pwdModalVisible.value = false;
        localStorage.removeItem('adminToken');
        router.push('/login');
      }
    } catch (err) {
      // 错误已由拦截器处理
    } finally {
      pwdLoading.value = false;
    }
  }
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
</style>
