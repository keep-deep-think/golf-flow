<template>
  <div class="audit-panel">
    <!-- 审核中状态 -->
    <template v-if="status === 'PENDING'">
      <div class="audit-header">
        <div class="audit-icon">⏳</div>
        <h3 class="audit-title">入驻申请审核中</h3>
        <p class="audit-subtitle">您的资料已提交，正在等待资质核验</p>
      </div>

      <div class="audit-steps">
        <div class="step-item completed">
          <div class="step-left">
            <div class="step-line"></div>
            <div class="step-dot"></div>
          </div>
          <div class="step-content">
            <div class="step-label">资料提交成功</div>
            <div class="step-time">刚才</div>
          </div>
        </div>
        <div class="step-item active">
          <div class="step-left">
            <div class="step-line"></div>
            <div class="step-dot"></div>
          </div>
          <div class="step-content">
            <div class="step-label">资质人工核验 (1-3个工作日)</div>
            <div class="step-desc">专属顾问张明正为您加速处理</div>
          </div>
        </div>
        <div class="step-item">
          <div class="step-left">
            <div class="step-dot"></div>
          </div>
          <div class="step-content">
            <div class="step-label">商户账号激活</div>
          </div>
        </div>
      </div>

      <div class="audit-footer">
        <button class="btn-secondary" @click="emit('back-to-login')">返回登录页</button>
      </div>
    </template>

    <!-- 驳回状态 -->
    <template v-else-if="status === 'REJECTED'">
      <div class="audit-header">
        <div class="audit-icon" style="background: #fff0f0; color: #ff4d4f">❌</div>
        <h3 class="audit-title" style="color: #ff4d4f">入驻申请已被驳回</h3>
        <p class="audit-subtitle">请根据以下原因补充材料后重新提交</p>
      </div>

      <div class="reject-reason-box">
        <div class="reject-label">驳回原因：</div>
        <div class="reject-content">{{ merchant?.rejectReason || '资料不完整或不符合要求' }}</div>
      </div>

      <div class="resubmit-form">
        <div class="form-group">
          <label class="form-label">重新上传营业执照</label>
          <input type="file" ref="resubmitLicenseInput" style="display: none" accept="image/*,.pdf" @change="handleResubmitFileChange" />
          <div class="upload-placeholder full" @click="triggerResubmitUpload">
            <span v-if="!resubmitForm.licenseFile">点击上传新的营业执照 (支持图片、PDF)</span>
            <span v-else style="color: var(--color-primary); font-weight: 600"> 📄 已选中: {{ resubmitForm.licenseFile.name }} </span>
          </div>
        </div>

        <button type="button" class="btn-submit" :disabled="isResubmitting" @click="handleResubmit">
          {{ isResubmitting ? '提交中...' : '重新提交审核' }}
        </button>
      </div>

      <div class="audit-footer">
        <button class="btn-secondary" @click="emit('back-to-login')">返回登录页</button>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
  import { reactive, ref } from 'vue';

  import { message } from 'ant-design-vue';

  import { updateMerchantProfile } from '@/api/merchant';
  import { uploadFile as apiUploadFile } from '@/api/oss';

  const props = defineProps<{
    status: 'PENDING' | 'REJECTED';
    merchant: any;
  }>();

  const emit = defineEmits(['back-to-login', 'submit-success']);

  const isResubmitting = ref(false);
  const resubmitForm = reactive({
    licenseFile: null as File | null,
  });
  const resubmitLicenseInput = ref<HTMLInputElement | null>(null);

  const triggerResubmitUpload = () => {
    resubmitLicenseInput.value?.click();
  };

  const handleResubmitFileChange = (e: Event) => {
    const files = (e.target as HTMLInputElement).files;
    if (files && files.length > 0) {
      resubmitForm.licenseFile = files[0];
    }
  };

  const handleResubmit = async () => {
    if (!resubmitForm.licenseFile) {
      message.warning('请上传新的营业执照');
      return;
    }

    try {
      isResubmitting.value = true;
      message.loading('正在上传营业执照...', 0);
      const uploadRes = await apiUploadFile(resubmitForm.licenseFile);
      const licenseUrl = uploadRes.data.url;
      message.destroy();

      const res: any = await updateMerchantProfile({
        licenseUrl,
        resubmit: true,
      });

      if (res.code === 0) {
        message.success('材料已重新提交，请等待审核');
        resubmitForm.licenseFile = null;
        emit('submit-success');
      }
    } finally {
      isResubmitting.value = false;
    }
  };
</script>

<style scoped>
  .audit-panel {
    width: 100%;
    max-width: 480px;
    margin: 0 auto;
  }

  .audit-header {
    text-align: center;
    margin-bottom: 40px;
  }

  .audit-icon {
    width: 80px;
    height: 80px;
    background: #f0fdf4;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 36px;
    margin: 0 auto 20px;
  }

  .audit-title {
    font-size: 24px;
    color: #1e293b;
    margin-bottom: 8px;
  }

  .audit-subtitle {
    color: #64748b;
    font-size: 15px;
  }

  .audit-steps {
    margin-bottom: 40px;
  }

  .step-item {
    display: flex;
    gap: 16px;
    padding-bottom: 30px;
  }

  .step-item:last-child {
    padding-bottom: 0;
  }

  .step-left {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 20px; /* 减小宽度 */
    flex-shrink: 0;
  }

  .step-content {
    flex: 1;
    padding-top: 0; /* 对齐微调 */
  }

  .step-line {
    position: absolute;
    top: 20px; /* 对应 dot 高度 */
    bottom: -30px;
    width: 2px;
    background: #e2e8f0;
    left: 50%;
    transform: translateX(-50%);
  }

  .step-item:last-child .step-line {
    display: none;
  }

  .step-dot {
    width: 20px; /* 24px -> 20px */
    height: 20px;
    border-radius: 50%;
    border: 2px solid #e2e8f0;
    background: white;
    z-index: 1;
    position: relative;
    box-sizing: border-box;
  }

  .step-item.active .step-dot {
    border-color: var(--color-primary);
    background: var(--color-primary);
    box-shadow: 0 0 0 4px #d1fae5;
  }

  .step-item.completed .step-dot {
    background: var(--color-primary);
    border-color: var(--color-primary);
  }

  .step-item.completed .step-line {
    background: var(--color-primary);
  }

  .step-label {
    font-weight: 600;
    color: #1e293b;
    margin-bottom: 4px;
    line-height: 20px; /* Match dot height */
    font-size: 15px; /* 减小字号 */
  }

  .step-item.active .step-label {
    color: var(--color-primary);
  }

  .step-time,
  .step-desc {
    font-size: 12px; /* 13px -> 12px */
    color: #64748b;
  }

  .audit-footer {
    text-align: center;
  }

  .btn-secondary {
    background: #f1f5f9;
    color: #475569;
    padding: 12px 32px;
    border-radius: 12px;
    border: none;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.25s;
  }

  .btn-secondary:hover {
    background: #e2e8f0;
  }

  .reject-reason-box {
    background: #fff0f0;
    border: 1px solid #ffd6d6;
    border-radius: 12px;
    padding: 20px;
    margin-bottom: 24px;
  }

  .reject-label {
    font-weight: 600;
    color: #ff4d4f;
    margin-bottom: 8px;
    font-size: 14px;
  }

  .reject-content {
    color: #333;
    font-size: 14px;
    line-height: 1.6;
  }

  .resubmit-form {
    margin-top: 20px;
  }

  .resubmit-form .form-group {
    margin-bottom: 20px;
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
