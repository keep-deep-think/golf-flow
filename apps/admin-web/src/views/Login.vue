<template>
  <div class="admin-login-wrapper">
    <div class="background-overlay"></div>
    <div class="login-card">
      <div class="login-header">
        <div class="logo-area">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="admin-icon">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
        </div>
        <h1 class="login-title">GolfFlow Admin</h1>
        <p class="login-subtitle">平台管理系统安全管理后台</p>
      </div>

      <Form :model="formState" name="login" layout="vertical" class="login-form" @finish="onFinish">
        <FormItem name="username" :rules="[{ required: true, message: '输入管理员账号' }]">
          <Input v-model:value="formState.username" placeholder="管理员账号" size="large">
            <template #prefix>
              <UserOutlined style="color: rgba(0, 0, 0, 0.25)" />
            </template>
          </Input>
        </FormItem>

        <FormItem name="password" :rules="[{ required: true, message: '输入登录密码' }]">
          <Input.Password v-model:value="formState.password" placeholder="密码" size="large">
            <template #prefix>
              <LockOutlined style="color: rgba(0, 0, 0, 0.25)" />
            </template>
          </Input.Password>
        </FormItem>

        <div class="form-options">
          <a-checkbox checked>记住我</a-checkbox>
          <a class="forgot-link">无法访问？</a>
        </div>

        <FormItem>
          <Button :loading="loading" type="primary" html-type="submit" class="login-submit-btn" size="large"> 安全登录 </Button>
        </FormItem>
      </Form>

      <div class="login-footer">
        <p>© 2026 GolfFlow 平台管理部</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { reactive, ref } from 'vue';
  import { useRouter } from 'vue-router';

  import { LockOutlined, UserOutlined } from '@ant-design/icons-vue';
  import { Button, Form, FormItem, Input, message } from 'ant-design-vue';

  const router = useRouter();
  const loading = ref(false);

  const formState = reactive({
    username: '',
    password: '',
  });

  const onFinish = (values: any) => {
    loading.value = true;
    // 模拟登录校验逻辑
    setTimeout(() => {
      if (values.username === 'admin' && values.password === 'hqsk123') {
        localStorage.setItem('adminToken', 'mock-token-' + Date.now());
        message.success('登录验证通过，欢迎回来');
        router.push({ name: 'Audit' }); // 登录后跳转到商户审核页面
      } else {
        message.error('账号或密码不正确');
      }
      loading.value = false;
    }, 1200);
  };
</script>

<style scoped>
  .admin-login-wrapper {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    background-color: #0f172a; /* Slate 900 */
    overflow: hidden;
    font-family:
      'Inter',
      -apple-system,
      BlinkMacSystemFont,
      sans-serif;
  }

  .background-overlay {
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle at center, rgba(30, 58, 138, 0.2) 0%, transparent 70%);
    animation: drift 20s linear infinite;
    pointer-events: none;
  }

  @keyframes drift {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  .login-card {
    position: relative;
    z-index: 10;
    width: 100%;
    max-width: 440px;
    padding: 48px 40px;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    border-radius: 20px;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
    border: 1px solid rgba(255, 255, 255, 0.1);
  }

  .login-header {
    text-align: center;
    margin-bottom: 32px;
  }

  .logo-area {
    width: 64px;
    height: 64px;
    background: #1e293b;
    border-radius: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 16px;
    color: #3b82f6;
    box-shadow: 0 10px 15px -3px rgba(59, 130, 246, 0.3);
  }

  .admin-icon {
    width: 32px;
    height: 32px;
  }

  .login-title {
    font-size: 28px;
    font-weight: 800;
    color: #0f172a;
    margin-bottom: 8px;
    letter-spacing: -0.5px;
  }

  .login-subtitle {
    color: #64748b;
    font-size: 14px;
    margin-bottom: 0;
  }

  .login-form :deep(.ant-input-affix-wrapper) {
    border-radius: 10px;
    padding: 8px 16px;
    border: 1px solid #e2e8f0;
    transition: all 0.3s;
  }

  .login-form :deep(.ant-input-affix-wrapper-focused) {
    border-color: #3b82f6;
    box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1);
  }

  .form-options {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;
  }

  .forgot-link {
    color: #3b82f6;
    font-size: 14px;
    font-weight: 500;
  }

  .login-submit-btn {
    width: 100%;
    height: 50px;
    background: #1e293b;
    border: none;
    border-radius: 12px;
    font-weight: 700;
    font-size: 16px;
    letter-spacing: 0.5px;
    transition: all 0.3s;
  }

  .login-submit-btn:hover {
    background: #334155;
    transform: translateY(-2px);
    box-shadow: 0 10px 15px -3px rgba(30, 41, 59, 0.4);
  }

  .login-footer {
    text-align: center;
    margin-top: 32px;
    color: #94a3b8;
    font-size: 12px;
  }
</style>
