<template>
  <form @submit.prevent="handleLogin">
    <!-- 密码登录模式 -->
    <template v-if="loginMode === 'password'">
      <div class="form-group">
        <label class="form-label">账号 / 手机号</label>
        <input type="text" class="form-input" v-model="loginForm.username" placeholder="请输入商户账号" />
      </div>
      <div class="form-group">
        <label class="form-label">密码</label>
        <input type="password" class="form-input" v-model="loginForm.password" placeholder="请输入密码" />
      </div>
      <div style="text-align: right; margin-bottom: 24px">
        <a href="#" class="forgot-link" @click.prevent="loginMode = 'sms'">忘记密码？</a>
      </div>
    </template>

    <!-- 短信验证码登录模式 -->
    <template v-else>
      <div class="form-group">
        <label class="form-label">手机号</label>
        <input type="tel" class="form-input" v-model="loginForm.phone" placeholder="请输入手机号" maxlength="11" />
      </div>
      <div class="form-row">
        <div class="form-group" style="flex: 1.5">
          <label class="form-label">验证码</label>
          <input type="text" class="form-input" v-model="loginForm.code" placeholder="6位数字" maxlength="6" />
        </div>
        <div class="form-group" style="flex: 1; align-self: flex-end">
          <button type="button" class="btn-code" :disabled="loginCountdown > 0" @click="handleSendLoginCode">
            {{ loginCountdown > 0 ? `${loginCountdown}s 后重发` : '获取验证码' }}
          </button>
        </div>
      </div>
      <div style="text-align: right; margin-bottom: 24px">
        <a href="#" class="forgot-link" @click.prevent="loginMode = 'password'">密码登录</a>
      </div>
    </template>

    <button type="submit" class="btn-submit" :disabled="isSubmitting">
      {{ isSubmitting ? '登录中...' : '登 录' }}
    </button>
  </form>
</template>

<script setup lang="ts">
  import { reactive, ref } from 'vue';

  import { message } from 'ant-design-vue';

  import { login as apiLogin, sendSmsCode } from '@/api/auth';

  const emit = defineEmits(['success']);

  const isSubmitting = ref(false);
  const loginMode = ref<'password' | 'sms'>('password');
  const loginCountdown = ref(0);
  let loginTimer: any = null;

  const loginForm = reactive({
    username: '',
    password: '',
    phone: '',
    code: '',
  });

  const handleSendLoginCode = async () => {
    if (!/^1[3-9]\d{9}$/.test(loginForm.phone)) {
      message.warning('请输入有效的手机号');
      return;
    }

    try {
      await sendSmsCode(loginForm.phone);
      message.success('验证码已发送 (默认 123456)');
      loginCountdown.value = 60;
      loginTimer = setInterval(() => {
        loginCountdown.value--;
        if (loginCountdown.value <= 0) clearInterval(loginTimer);
      }, 1000);
    } catch (err) {}
  };

  const handleLogin = async () => {
    if (loginMode.value === 'password') {
      if (!loginForm.username || !loginForm.password) {
        message.warning('请输入账号和密码');
        return;
      }

      try {
        isSubmitting.value = true;
        const res: any = await apiLogin({
          type: 'password',
          account: loginForm.username,
          password: loginForm.password,
        });

        if (res.code === 0) {
          emit('success', res.data);
        }
      } finally {
        isSubmitting.value = false;
      }
    } else {
      if (!loginForm.phone || !loginForm.code) {
        message.warning('请输入手机号和验证码');
        return;
      }

      try {
        isSubmitting.value = true;
        const res: any = await apiLogin({
          type: 'sms',
          account: loginForm.phone,
          code: loginForm.code,
        });

        if (res.code === 0) {
          emit('success', res.data);
        }
      } finally {
        isSubmitting.value = false;
      }
    }
  };
</script>

<style scoped>
  .form-group {
    margin-bottom: 20px;
  }

  .form-row {
    display: flex;
    gap: 20px;
    margin-bottom: 20px;
  }

  .form-row .form-group {
    margin-bottom: 0;
  }

  .form-label {
    display: block;
    margin-bottom: 8px;
    color: #334155;
    font-weight: 700;
    font-size: 13px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .form-input {
    width: 100%;
    padding: 14px 18px;
    border: 2px solid #f1f5f9;
    border-radius: 12px;
    font-size: 14px;
    transition: all 0.25s;
    background: #f8fafc;
    color: #1e293b;
    font-weight: 500;
    box-sizing: border-box;
  }

  .form-input:focus {
    border-color: var(--color-primary);
    background: white;
    outline: none;
    box-shadow: 0 0 0 5px rgba(27, 67, 50, 0.1);
  }

  .btn-code {
    width: 100%;
    height: 52px;
    border: 2px solid #e2e8f0;
    border-radius: 12px;
    background: white;
    color: var(--color-primary);
    font-weight: 600;
    cursor: pointer;
    transition: all 0.25s;
    font-size: 14px;
  }

  .btn-code:hover {
    background: #f0fdf4;
  }

  .btn-code:disabled {
    border-color: #e2e8f0;
    color: #94a3b8;
    cursor: not-allowed;
  }

  .forgot-link {
    color: var(--color-primary);
    font-size: 14px;
    text-decoration: none;
    font-weight: 500;
  }

  .btn-submit {
    width: 100%;
    padding: 18px;
    background: var(--color-primary);
    color: white;
    border: none;
    border-radius: 14px;
    font-size: 17px;
    font-weight: 800;
    cursor: pointer;
    transition: all 0.3s;
    margin-top: 10px;
    letter-spacing: 1px;
  }

  .btn-submit:hover {
    background: var(--color-primary-light);
    transform: translateY(-2px);
    box-shadow: 0 15px 30px -5px rgba(27, 67, 50, 0.4);
  }

  .btn-submit:active {
    transform: translateY(0);
  }

  .btn-submit:disabled {
    background: #94a3b8;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
</style>
