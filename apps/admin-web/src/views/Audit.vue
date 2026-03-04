<template>
  <div class="audit-container">
    <Card :bordered="false" style="margin-bottom: 16px">
      <Space>
        <Select v-model:value="filterStatus" style="width: 120px" @change="queryList">
          <a-select-option value="all">全部状态</a-select-option>
          <a-select-option value="PENDING">待审核</a-select-option>
          <a-select-option value="ACTIVE">已通过</a-select-option>
          <a-select-option value="REJECTED">已驳回</a-select-option>
        </Select>
        <Input.Search v-model:value="searchKeyword" placeholder="搜索商户名称..." style="width: 250px" @search="queryList" @change="queryList" />
      </Space>
    </Card>

    <Table :loading="loading" :dataSource="dataSource" :columns="columns" :pagination="{ pageSize: 10 }" :scroll="{ x: 1100 }">
      <template #bodyCell="{ column, record, text }">
        <template v-if="column.key === 'name'">
          <div>
            <div style="font-weight: 600">{{ text }}</div>
            <div style="font-size: 12px; color: #8c8c8c">{{ record.address || '地址未完善' }}</div>
          </div>
        </template>
        <template v-else-if="column.key === 'type'">
          {{ text === 'COURSE' ? '高尔夫球场' : text === 'EVENT' ? '赛事公司' : text === 'PRACTICE' ? '练习场' : text }}
        </template>
        <template v-else-if="column.key === 'licenseUrl'">
          <Image v-if="record.licenseUrl" :src="record.licenseUrl" :width="100" :height="60" style="object-fit: cover; border-radius: 4px; cursor: pointer" />
          <span v-else style="color: #8c8c8c">未上传</span>
        </template>
        <template v-else-if="column.key === 'rejectReason'">
          <div v-if="text" style="font-size: 13px; color: #ff4d4f; max-width: 230px; word-break: break-all">
            {{ text }}
          </div>
          <span v-else style="color: #8c8c8c">无</span>
        </template>
        <template v-else-if="column.key === 'status'">
          <Tag :color="text === 'PENDING' ? 'processing' : text === 'ACTIVE' ? 'success' : 'error'">
            {{ text === 'PENDING' ? '待审核' : text === 'ACTIVE' ? '已通过' : '已驳回' }}
          </Tag>
        </template>
        <template v-else-if="column.key === 'action'">
          <Space size="small">
            <template v-if="record.status === 'PENDING'">
              <Button type="link" size="small" @click="handlePass(record)">通过</Button>
              <Button type="link" danger size="small" @click="handleShowRejectModal(record)">驳回</Button>
            </template>
            <template v-else>
              <Button type="link" size="small" @click="handleShowDetail(record)">查看详情</Button>
            </template>
            <Button type="link" danger size="small" @click="handleDelete(record)">删除</Button>
          </Space>
        </template>
      </template>
    </Table>

    <!-- 驳回原因弹窗 -->
    <Modal v-model:open="rejectModalVisible" title="驳回入驻申请" cancel-text="取消" ok-text="确认驳回" ok-type="danger" @ok="handleRejectConfirm">
      <Form layout="vertical">
        <FormItem label="驳回原因" required>
          <Input.TextArea v-model:value="rejectForm.reason" placeholder="请详细描述驳回原因，方便商户修改后重新提交..." :rows="4" />
        </FormItem>
      </Form>
    </Modal>

    <!-- 详情弹窗 -->
    <Modal v-model:open="detailModalVisible" title="商户详情" :footer="null" width="600px">
      <div v-if="detailRecord" class="detail-content">
        <div class="detail-row">
          <span class="detail-label">商户名称：</span>
          <span class="detail-value">{{ detailRecord.name }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">商户类型：</span>
          <span class="detail-value">{{ detailRecord.type === 'COURSE' ? '高尔夫球场' : detailRecord.type === 'EVENT' ? '赛事公司' : '练习场' }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">经营地址：</span>
          <span class="detail-value">{{ detailRecord.address || '未填写' }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">联系电话：</span>
          <span class="detail-value">{{ detailRecord.contactPhone || '未填写' }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">统一信用代码：</span>
          <span class="detail-value">{{ detailRecord.licenseCode || '未填写' }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">营业执照：</span>
          <span class="detail-value">
            <Image v-if="detailRecord.licenseUrl" :src="detailRecord.licenseUrl" :width="150" style="border-radius: 4px" />
            <span v-else style="color: #999">未上传</span>
          </span>
        </div>
        <div class="detail-row">
          <span class="detail-label">提交时间：</span>
          <span class="detail-value">{{ detailRecord.createdAtFormatted }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">当前状态：</span>
          <span class="detail-value">
            <Tag :color="detailRecord.status === 'PENDING' ? 'processing' : detailRecord.status === 'ACTIVE' ? 'success' : 'error'">
              {{ detailRecord.status === 'PENDING' ? '待审核' : detailRecord.status === 'ACTIVE' ? '已通过' : '已驳回' }}
            </Tag>
          </span>
        </div>

        <!-- 驳回信息 -->
        <template v-if="detailRecord.status === 'REJECTED'">
          <div class="detail-row" style="margin-top: 16px; padding-top: 16px; border-top: 1px solid #f0f0f0">
            <span class="detail-label" style="color: #ff4d4f">驳回原因：</span>
            <span class="detail-value" style="color: #ff4d4f">{{ detailRecord.rejectReason || '未填写' }}</span>
          </div>
          <div class="resubmit-link-box">
            <div class="resubmit-label">重新填写链接（将此链接发送给商户）：</div>
            <div class="resubmit-link">
              <Input :value="getResubmitLink(detailRecord.id)" readonly />
              <Button type="primary" @click="copyResubmitLink(detailRecord.id)">复制链接</Button>
            </div>
          </div>
        </template>
      </div>
    </Modal>
  </div>
</template>

<script setup lang="ts">
  import { onMounted, reactive, ref } from 'vue';

  import { Button, Card, Form, FormItem, Image, Input, Modal, Select, Space, Table, Tag, message } from 'ant-design-vue';
  import dayjs from 'dayjs';
  import timezone from 'dayjs/plugin/timezone';
  import utc from 'dayjs/plugin/utc';

  import { auditMerchant, deleteMerchant, fetchAllMerchants } from '@/api/merchant';

  // 配置 dayjs 使用北京时区
  dayjs.extend(utc);
  dayjs.extend(timezone);

  const dataSource = ref<any[]>([]);
  const loading = ref(false);
  const filterStatus = ref('all');
  const searchKeyword = ref('');

  const queryList = async () => {
    try {
      loading.value = true;
      const params: any = {};
      if (filterStatus.value !== 'all') {
        params.status = filterStatus.value;
      }
      if (searchKeyword.value.trim()) {
        params.keyword = searchKeyword.value.trim();
      }
      const res: any = await fetchAllMerchants(params);
      if (res.code === 0) {
        dataSource.value = res.data.map((item: any) => ({
          ...item,
          key: item.id.toString(),
          // 适配联系人显示 (优先显示法人/申请人姓名)
          contact: `${item.legalPerson || item.contactPerson || '管理员'} (${item.owner?.phone || item.contactPhone || '未绑定'})`,
          // 格式化日期（直接显示字面量，忽略本地转换）
          createdAtFormatted: dayjs.utc(item.createdAt).format('YYYY-MM-DD HH:mm:ss'),
        }));
      }
    } catch (err) {
      console.error('获取商户列表失败:', err);
    } finally {
      loading.value = false;
    }
  };

  onMounted(() => {
    queryList();
  });

  const columns = [
    {
      title: '申请方名称',
      dataIndex: 'name',
      key: 'name',
      width: 180,
    },

    {
      title: '营业执照',
      dataIndex: 'licenseUrl',
      key: 'licenseUrl',
      width: 180,
    },
    {
      title: '联系人',
      dataIndex: 'contact',
      key: 'contact',
      width: 160,
    },
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
      width: 120,
    },
    {
      title: '提交时间',
      dataIndex: 'createdAtFormatted',
      key: 'createdAt',
      width: 150,
    },
    {
      title: '驳回原因',
      dataIndex: 'rejectReason',
      key: 'rejectReason',
      width: 200,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
    },
    {
      title: '操作',
      key: 'action',
      fixed: 'right' as const,
      width: 120,
    },
  ];

  // 驳回逻辑相关
  const rejectModalVisible = ref(false);
  const currentRecord = ref<any>(null);
  const rejectForm = reactive({
    reason: '',
  });

  // 详情弹窗状态
  const detailModalVisible = ref(false);
  const detailRecord = ref<any>(null);

  function handleShowDetail(record: any) {
    detailRecord.value = record;
    detailModalVisible.value = true;
  }

  // 生成重填链接
  function getResubmitLink(merchantId: number) {
    const baseUrl = import.meta.env.VITE_MERCHANT_WEB_URL || 'http://localhost:3002';
    return `${baseUrl}/login?resubmit=${merchantId}`;
  }

  function copyResubmitLink(merchantId: number) {
    const link = getResubmitLink(merchantId);
    navigator.clipboard
      .writeText(link)
      .then(() => {
        message.success('链接已复制到剪贴板');
      })
      .catch(() => {
        message.error('复制失败，请手动复制');
      });
  }

  async function handlePass(record: any) {
    try {
      const res: any = await auditMerchant(record.id, 'ACTIVE');
      if (res.code === 0) {
        message.success('已批准入驻');
        queryList();
      }
    } catch (err) {
      message.error('审核操作失败');
    }
  }

  function handleShowRejectModal(record: any) {
    currentRecord.value = record;
    rejectForm.reason = '';
    rejectModalVisible.value = true;
  }

  async function handleRejectConfirm() {
    if (!rejectForm.reason.trim()) {
      return message.warning('必须输入驳回原因');
    }

    try {
      const res: any = await auditMerchant(currentRecord.value.id, 'REJECTED', rejectForm.reason);
      if (res.code === 0) {
        message.success('已驳回申请，原因已记录');
        rejectModalVisible.value = false;
        queryList();
      }
    } catch (err) {
      message.error('驳回操作失败');
    }
  }

  async function handleDelete(record: any) {
    Modal.confirm({
      title: '确认删除',
      content: `删除后不可恢复，确定要删除商户“${record.name}”吗？`,
      okType: 'danger',
      okText: '确认删除',
      cancelText: '取消',
      async onOk() {
        try {
          const res: any = await deleteMerchant(record.id);
          if (res.code === 0) {
            message.success('删除成功');
            queryList();
          }
        } catch (err) {
          message.error('删除操作失败');
        }
      },
    });
  }
</script>

<style scoped>
  .audit-container {
    padding: 0;
  }

  /* 隐藏滚动条但保持滚动功能 */
  :deep(.ant-table-body) {
    scrollbar-width: none; /* Firefox */
    -ms-overflow-style: none; /* IE/Edge */
  }
  :deep(.ant-table-body)::-webkit-scrollbar {
    display: none; /* Chrome/Safari/Opera */
  }

  /* 详情弹窗样式 */
  .detail-content {
    padding: 8px 0;
  }

  .detail-row {
    display: flex;
    margin-bottom: 12px;
    line-height: 1.6;
  }

  .detail-label {
    flex-shrink: 0;
    width: 110px;
    color: #666;
    font-weight: 500;
  }

  .detail-value {
    flex: 1;
    color: #333;
  }

  .resubmit-link-box {
    margin-top: 16px;
    padding: 16px;
    background: #f6ffed;
    border: 1px solid #b7eb8f;
    border-radius: 8px;
  }

  .resubmit-label {
    font-weight: 600;
    color: #52c41a;
    margin-bottom: 10px;
    font-size: 14px;
  }

  .resubmit-link {
    display: flex;
    gap: 8px;
  }

  .resubmit-link :deep(.ant-input) {
    flex: 1;
    font-size: 12px;
  }
</style>
