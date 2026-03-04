<template>
  <form @submit.prevent="handleRegister">
    <!-- 驳回提示 -->
    <div v-if="rejectReasonTip" class="reject-alert">
      <div class="alert-icon">⚠️</div>
      <div class="alert-content">
        <div class="alert-title">上一份申请被驳回</div>
        <div class="alert-desc">{{ rejectReasonTip }}</div>
      </div>
    </div>

    <!-- 步骤条 -->
    <div class="steps-nav">
      <div class="step-nav-item" :class="{ active: currentStep >= 1 }">
        <div class="step-num">1</div>
        <span class="step-text">基本信息</span>
      </div>
      <div class="step-line" :class="{ active: currentStep >= 2 }"></div>
      <div class="step-nav-item" :class="{ active: currentStep >= 2 }">
        <div class="step-num">2</div>
        <span class="step-text">资质认证</span>
      </div>
      <div class="step-line" :class="{ active: currentStep >= 3 }"></div>
      <div class="step-nav-item" :class="{ active: currentStep >= 3 }">
        <div class="step-num">3</div>
        <span class="step-text">账号绑定</span>
      </div>
    </div>

    <!-- 步骤 1：基本信息 -->
    <div v-show="currentStep === 1">
      <div class="form-row">
        <div class="form-group half">
          <label class="form-label">机构名称</label>
          <input type="text" class="form-input" v-model="registerForm.orgName" placeholder="球场全称" />
        </div>
        <div class="form-group half">
          <label class="form-label">法人代表</label>
          <input type="text" class="form-input" v-model="registerForm.legalPerson" placeholder="姓名" />
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">统一社会信用代码</label>
        <input type="text" class="form-input" v-model="registerForm.licenseCode" placeholder="18位信用代码" maxlength="18" />
      </div>

      <div class="form-group">
        <label class="form-label">商户类型</label>
        <Select v-model:value="registerForm.type" :options="merchantTypeOptions" size="large" class="custom-select-height" style="width: 100%" />
      </div>

      <div class="form-group">
        <label class="form-label">经营地址</label>
        <input type="text" class="form-input" v-model="registerForm.address" placeholder="如：广东省深圳市南山区XX路 XX号" />
      </div>
    </div>

    <!-- 步骤 2：资质认证 -->
    <div v-show="currentStep === 2">
      <div class="form-group">
        <label class="form-label">营业执照</label>
        <input type="file" ref="licenseInput" style="display: none" accept="image/*,.pdf" @change="handleFileChange" />

        <!-- 优先级：本地选中的图片 > 远程回显的图片 > 上传占位符 -->
        <div v-if="registerForm.localPreviewUrl" class="license-preview">
          <img :src="registerForm.localPreviewUrl" class="preview-img" />
          <div class="preview-actions">
            <button
              type="button"
              class="btn-delete"
              @click="
                registerForm.licenseFile = null;
                registerForm.localPreviewUrl = '';
              "
            >
              删除
            </button>
          </div>
        </div>

        <div v-else-if="registerForm.existingLicenseUrl" class="license-preview">
          <img :src="registerForm.existingLicenseUrl" class="preview-img" />
          <div class="preview-actions">
            <button type="button" class="btn-delete" @click="registerForm.existingLicenseUrl = ''">删除</button>
          </div>
        </div>

        <div v-else class="upload-placeholder full" @click="triggerUpload">
          <span>点击上传营业执照副本 (支持图片、PDF)</span>
        </div>
      </div>
    </div>

    <!-- 步骤 3：账号绑定 -->
    <div v-show="currentStep === 3">
      <div class="form-row">
        <div class="form-group" style="flex: 1.5">
          <label class="form-label">联系手机</label>
          <input type="tel" class="form-input" v-model="registerForm.phone" placeholder="用于接收通知" maxlength="11" />
        </div>
        <div class="form-group" style="flex: 1; align-self: flex-end">
          <button type="button" class="btn-code" :disabled="countdown > 0" @click="handleSendCode">
            {{ countdown > 0 ? `${countdown}s 后重发` : '获取验证码' }}
          </button>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">短信验证码</label>
        <input type="text" class="form-input" v-model="registerForm.code" placeholder="6位数字" maxlength="6" />
      </div>
    </div>

    <!-- 底部按钮 -->
    <div class="form-actions">
      <button type="button" class="btn-secondary" v-if="currentStep > 1" @click="prevStep">上一步</button>
      <button type="button" class="btn-submit" v-if="currentStep < 3" @click="nextStep">下一步</button>
      <button type="submit" class="btn-submit" v-if="currentStep === 3" :disabled="isSubmitting">
        {{ isSubmitting ? '提交中...' : '提交入驻申请' }}
      </button>
    </div>
  </form>
</template>

<script setup lang="ts">
  import { reactive, ref, watch } from 'vue';

  import { Select, message } from 'ant-design-vue';

  import { sendSmsCode } from '@/api/auth';
  import { applyMerchant } from '@/api/merchant';
  import { uploadFile as apiUploadFile } from '@/api/oss';

  const props = defineProps<{
    resubmitInfo?: any;
  }>();

  const emit = defineEmits(['success']);

  const isSubmitting = ref(false);
  const currentStep = ref(1);

  const registerForm = reactive({
    orgName: '',
    type: 'COURSE',
    legalPerson: '',
    licenseCode: '',
    address: '',
    phone: '',
    code: '',
    licenseFile: null as File | null,
    existingLicenseUrl: '',
    localPreviewUrl: '',
    coursePhotos: [] as File[],
  });

  const merchantTypeOptions = [
    { value: 'COURSE', label: '高尔夫球场 (全功能：预订/CRM/赛事/财务)' },
    { value: 'PRACTICE', label: '练习场 (全功能：预订/CRM/赛事/财务)' },
    { value: 'EVENT', label: '赛事管理公司 (仅赛事管理与球童财务，无场地预订)' },
  ];

  // 驳回原因提示（如果有 resubmitInfo）
  const rejectReasonTip = ref('');

  // 监听 resubmitInfo 填充表单
  watch(
    () => props.resubmitInfo,
    (info) => {
      if (info) {
        registerForm.orgName = info.name;
        registerForm.type = info.type;
        registerForm.legalPerson = info.legalPerson || info.contactPerson || '';
        registerForm.licenseCode = info.licenseCode;
        registerForm.address = info.address || '';
        registerForm.phone = info.contactPhone;
        registerForm.existingLicenseUrl = info.licenseUrl;

        if (info.rejectReason) {
          rejectReasonTip.value = info.rejectReason;
        }
      }
    },
    { immediate: true }
  );

  const countdown = ref(0);
  let timer: any = null;

  const handleSendCode = async () => {
    if (!/^1[3-9]\d{9}$/.test(registerForm.phone)) {
      message.warning('请输入有效的手机号');
      return;
    }
    try {
      await sendSmsCode(registerForm.phone);
      message.success('验证码已发送 (默认 123456)');
      countdown.value = 60;
      timer = setInterval(() => {
        countdown.value--;
        if (countdown.value <= 0) clearInterval(timer);
      }, 1000);
    } catch (err) {}
  };

  const handleFileChange = (e: Event) => {
    const files = (e.target as HTMLInputElement).files;
    if (files && files.length > 0) {
      registerForm.licenseFile = files[0];
      if (registerForm.localPreviewUrl) {
        URL.revokeObjectURL(registerForm.localPreviewUrl);
      }
      registerForm.localPreviewUrl = URL.createObjectURL(files[0]);
    }
  };

  const licenseInput = ref<HTMLInputElement | null>(null);
  const triggerUpload = () => {
    licenseInput.value?.click();
  };

  const nextStep = () => {
    if (currentStep.value === 1) {
      if (!registerForm.orgName || !registerForm.licenseCode || !registerForm.address || !registerForm.legalPerson) {
        message.warning('请填写完整的机构信息');
        return;
      }
    }
    if (currentStep.value === 2) {
      const hasLicense = registerForm.licenseFile || registerForm.existingLicenseUrl;
      if (!hasLicense) {
        message.warning('请上传营业执照');
        return;
      }
    }
    currentStep.value++;
  };

  const prevStep = () => {
    currentStep.value--;
  };

  const handleRegister = async () => {
    // 最终校验
    const hasLicense = registerForm.licenseFile || registerForm.existingLicenseUrl;
    if (!registerForm.orgName || !registerForm.phone || !registerForm.code || !registerForm.licenseCode || !hasLicense) {
      message.warning('请确认所有信息已完善');
      return;
    }

    try {
      isSubmitting.value = true;
      let licenseUrl = registerForm.existingLicenseUrl;
      if (registerForm.licenseFile) {
        message.loading('正在上传营业执照...', 0);
        const uploadRes = await apiUploadFile(registerForm.licenseFile);
        licenseUrl = uploadRes.data.url;
        message.destroy();
      }

      const res: any = await applyMerchant({
        name: registerForm.orgName,
        type: registerForm.type as any,
        phone: registerForm.phone,
        code: registerForm.code,
        licenseUrl,
        licenseCode: registerForm.licenseCode,
        address: registerForm.address,
        legalPerson: registerForm.legalPerson,
        contactPerson: registerForm.legalPerson, // 也作为联系人提交
      });

      if (res.code === 0) {
        emit('success');
      }
    } finally {
      isSubmitting.value = false;
    }
  };
</script>

<style scoped>
  /* 统一样式 */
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
  .form-group.half {
    flex: 1;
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

  .form-select {
    width: 100%;
    height: 52px;
    padding: 10px 20px;
    border: 2px solid #f1f5f9;
    border-radius: 14px;
    background: #f8fafc;
    font-size: 15px;
    font-weight: 500;
    color: #1e293b;
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%231b4332'%3E%3Cpath d='M7 10l5 5 5-5z'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 16px center;
    background-size: 24px;
    transition: all 0.25s;
    cursor: pointer;
  }
  .form-select:focus {
    border-color: var(--color-primary);
    background-color: white;
    outline: none;
    box-shadow: 0 0 0 5px rgba(27, 67, 50, 0.1);
  }

  /* 覆盖 AntD Select 样式以匹配 */
  :deep(.custom-select-height .ant-select-selector) {
    height: 52px !important;
    border-radius: 12px !important;
    background-color: #f8fafc !important;
    border: 2px solid #f1f5f9 !important;
    display: flex;
    align-items: center;
    padding: 0 18px !important; /* 与 Input padding 一致 */
    box-shadow: none !important;
  }

  :deep(.custom-select-height .ant-select-selection-item) {
    font-size: 14px !important;
    color: #1e293b !important;
    font-weight: 500 !important;
    line-height: normal !important;
  }

  /* 去除默认 hover 边框变色，保持一致性，除非 Input 有 hover */
  :deep(.custom-select-height:not(.ant-select-disabled):hover .ant-select-selector) {
    border-color: #f1f5f9 !important;
  }

  /* 聚焦/打开状态 */
  :deep(.custom-select-height.ant-select-focused .ant-select-selector),
  :deep(.custom-select-height.ant-select-open .ant-select-selector) {
    border-color: var(--color-primary) !important;
    background-color: white !important;
    box-shadow: 0 0 0 5px rgba(27, 67, 50, 0.1) !important;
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

  .upload-placeholder {
    height: 52px;
    border: 2px dashed #e2e8f0;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    color: #94a3b8;
    background: #ffffff;
    cursor: pointer;
    transition: all 0.25s;
  }
  .upload-placeholder:hover {
    border-color: var(--color-primary);
    background: #f8fafc;
    color: var(--color-primary);
  }
  .upload-placeholder.full {
    padding: 40px;
    height: auto;
    min-height: 120px;
    flex-direction: column;
    gap: 12px;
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

  .btn-secondary {
    background: #f1f5f9;
    color: #475569;
    padding: 18px;
    border-radius: 14px;
    border: none;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.25s;
    font-size: 16px;
  }
  .btn-secondary:hover {
    background: #e2e8f0;
  }

  /* 步骤条样式 */
  .steps-nav {
    display: flex;
    align-items: flex-start; /* 顶部对齐，方便线对齐圆圈 */
    justify-content: space-between;
    margin-bottom: 30px;
    padding: 0 10px;
  }
  .step-nav-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    color: #94a3b8;
    position: relative;
    z-index: 2;
  }
  .step-nav-item.active {
    color: var(--color-primary);
  }
  .step-num {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: #f1f5f9;
    color: #64748b;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    font-weight: 600;
    transition: all 0.3s;
  }
  .step-nav-item.active .step-num {
    background: var(--color-primary);
    color: white;
  }
  .step-text {
    font-size: 13px;
    font-weight: 500;
  }

  /* 连接线 */
  .step-line {
    flex: 1;
    height: 1px;
    background: #e2e8f0;
    margin: 14px 10px 0; /* 垂直居中于 28px 高的圆圈 (14px) */
    transition: all 0.3s;
  }
  .step-line.active {
    background: var(--color-primary);
  }

  .form-actions {
    display: flex;
    gap: 16px;
    margin-top: 30px;
  }
  .form-actions button {
    flex: 1;
  }

  .reject-alert {
    background: #fffbe6;
    border: 1px solid #ffe58f;
    padding: 16px;
    border-radius: 8px;
    display: flex;
    gap: 12px;
    margin-bottom: 24px;
  }
  .alert-icon {
    font-size: 20px;
  }
  .alert-content {
    flex: 1;
  }
  .alert-title {
    font-weight: 600;
    color: #faad14;
    margin-bottom: 4px;
    font-size: 14px;
  }
  .alert-desc {
    color: #666;
    font-size: 13px;
    line-height: 1.5;
  }

  .license-preview {
    position: relative;
    width: 100%;
    height: 120px;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    overflow: hidden;
  }
  .preview-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .preview-actions {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.3s;
  }
  .license-preview:hover .preview-actions {
    opacity: 1;
  }
  .btn-delete {
    background: #ff4d4f;
    color: white;
    border: none;
    padding: 6px 16px;
    border-radius: 4px;
    cursor: pointer;
    font-size: 14px;
  }
</style>
