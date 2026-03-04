<template>
  <div class="login-wrapper">
    <div class="login-container">
      <div class="login-sidebar">
        <div class="brand-title">GolfFlow Merchant</div>
        <div class="brand-desc">
          为高尔夫球场和赛事机构提供一站式数字化运营解决方案。<br /><br />
          ✓ 智能预订管理系统<br />
          ✓ 赛事自动化运营<br />
          ✓ 会员 CRM 与精准营销
        </div>
      </div>

      <div class="login-content">
        <!-- 审核状态 / 驳回状态 -->
        <AuditStatus
          v-if="isAuditActive || isRejectedActive"
          :status="isAuditActive ? 'PENDING' : 'REJECTED'"
          :merchant="rejectedMerchant"
          @back-to-login="handleBackToLogin"
          @submit-success="handleResubmitSuccess"
        />

        <!-- 登录 / 注册 表单 -->
        <template v-else>
          <div class="tab-header">
            <button class="tab-btn" :class="{ active: activeTab === 'login' }" @click="activeTab = 'login'">商户登录</button>
            <button class="tab-btn" :class="{ active: activeTab === 'register' }" @click="activeTab = 'register'">入驻申请</button>
          </div>

          <KeepAlive>
            <LoginForm v-if="activeTab === 'login'" @success="handleLoginSuccess" />
            <RegisterForm v-else :resubmit-info="resubmitInfo" @success="handleRegisterSuccess" />
          </KeepAlive>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { onMounted, onUnmounted, ref } from 'vue';
  import { useRoute, useRouter } from 'vue-router';

  import { message } from 'ant-design-vue';

  import { getMerchantResubmitInfo } from '@/api/merchant';
  import { useMerchantStore } from '@/stores/useMerchantStore';

  import AuditStatus from './AuditStatus.vue';
  import LoginForm from './LoginForm.vue';
  import RegisterForm from './RegisterForm.vue';

  const route = useRoute();
  const router = useRouter();
  const merchantStore = useMerchantStore();

  const activeTab = ref<'login' | 'register'>('login');
  const isAuditActive = ref(false); // 审核中
  const isRejectedActive = ref(false); // 被驳回
  const rejectedMerchant = ref<any>(null);
  const resubmitInfo = ref<any>(null); // 重填回显信息

  const handleLoginSuccess = (data: any) => {
    const { merchant, user, token } = data;

    if (!merchant) {
      message.error('该账号未关联商户信息');
      return;
    }

    // 存储 token 和用户信息
    localStorage.setItem('token', token);
    merchantStore.setAuthInfo(user, merchant);

    if (merchant.status === 'PENDING') {
      isAuditActive.value = true;
      activeTab.value = 'login';
      return;
    }

    if (merchant.status === 'REJECTED') {
      rejectedMerchant.value = merchant;
      isRejectedActive.value = true;
      return;
    }

    // ACTIVE
    message.success('登录成功');
    router.push('/');
  };

  const handleRegisterSuccess = () => {
    isAuditActive.value = true;
    activeTab.value = 'login';
    resubmitInfo.value = null; // 清除重填信息，防止下次进入自动填充
  };

  const handleBackToLogin = () => {
    isAuditActive.value = false;
    isRejectedActive.value = false;
    rejectedMerchant.value = null;
    resubmitInfo.value = null; // 确保清除
    activeTab.value = 'login';
  };

  const handleResubmitSuccess = () => {
    isRejectedActive.value = false;
    isAuditActive.value = true;
  };

  // 检查 URL 参数
  onMounted(async () => {
    const resubmitId = route.query.resubmit as string;
    if (resubmitId) {
      try {
        const res: any = await getMerchantResubmitInfo(+resubmitId);
        if (res.code === 0 && res.data) {
          resubmitInfo.value = res.data;
          activeTab.value = 'register';
          message.info('请修改资料后重新提交');
        }
      } catch (err) {
        console.error('加载商户信息失败:', err);
      }
    }
  });
</script>

<style scoped>
  .login-wrapper {
    --color-primary: #1b4332;
    --color-primary-light: #2d6a4f;
    --color-accent: #22c55e;
    --text-primary: #1e293b;
    --text-secondary: #64748b;

    background:
      linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)),
      url('@/assets/golf-bg.jpg') no-repeat center center;
    background-size: cover;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    font-family:
      'Inter',
      -apple-system,
      BlinkMacSystemFont,
      sans-serif;
    padding: 20px;
    overflow: auto;
  }

  .login-container {
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-radius: 24px;
    box-shadow: 0 50px 100px -20px rgba(0, 0, 0, 0.6);
    width: 1040px;
    max-width: 100%;
    display: flex;
    overflow: hidden;
    min-height: 640px;
    border: 1px solid rgba(255, 255, 255, 0.2);
  }

  .login-sidebar {
    width: 42%;
    background: var(--color-primary);
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 60px;
    color: white;
    background-image: linear-gradient(135deg, rgba(27, 67, 50, 0.95), rgba(45, 106, 79, 0.85));
  }

  .login-content {
    flex: 1;
    padding: 60px 80px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    background: rgba(255, 255, 255, 0.8);
  }

  .brand-title {
    font-size: 38px;
    font-weight: 800;
    margin-bottom: 24px;
    letter-spacing: -1px;
    line-height: 1.1;
  }

  .brand-desc {
    font-size: 17px;
    opacity: 0.9;
    line-height: 1.8;
  }

  .tab-header {
    display: flex;
    gap: 40px;
    margin-bottom: 44px;
    border-bottom: 2px solid rgba(241, 245, 249, 0.5);
  }

  .tab-btn {
    padding: 12px 0;
    font-size: 19px;
    font-weight: 700;
    color: var(--text-secondary);
    cursor: pointer;
    position: relative;
    background: none;
    border: none;
    transition: all 0.3s;
  }

  .tab-btn.active {
    color: var(--color-primary);
  }

  .tab-btn.active::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 0;
    width: 100%;
    height: 3px;
    background: var(--color-primary);
    border-radius: 4px;
  }
</style>
