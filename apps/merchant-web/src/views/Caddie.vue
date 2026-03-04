<template>
  <div class="caddie-container">
    <div class="page-header">
      <h2 class="page-title">球童管理</h2>
      <div class="header-actions" v-if="roleType === 'course'">
        <Input placeholder="搜索球童..." style="width: 240px" prefix-icon="search">
          <template #prefix><SearchOutlined /></template>
        </Input>
        <Button type="primary">+ 添加球童 (招聘)</Button>
      </div>
    </div>

    <!-- Course View -->
    <div v-if="roleType === 'course'">
      <Row :gutter="16" class="stats-row">
        <Col :span="6">
          <Card bordered>
            <Statistic title="总球童数" :value="86" />
          </Card>
        </Col>
        <Col :span="6">
          <Card bordered>
            <Statistic title="今日在岗" :value="42" />
            <div class="trend up"><ArrowUpOutlined /> 5</div>
          </Card>
        </Col>
        <Col :span="6">
          <Card bordered>
            <Statistic title="平均评分" :value="4.8" :precision="1" suffix="⭐" />
          </Card>
        </Col>
        <Col :span="6">
          <Card bordered>
            <Statistic title="本月服务场次" :value="1256" />
          </Card>
        </Col>
      </Row>

      <Card class="table-card" :bordered="false" title="球童列表">
        <template #extra>
          <div class="filter-group">
            <Button size="small">全部</Button>
            <Button size="small" type="primary" ghost>在岗</Button>
            <Button size="small">休息</Button>
          </div>
        </template>
        <Table :columns="caddieColumns" :dataSource="caddies">
          <template #bodyCell="{ column, record }">
            <template v-if="column.key === 'name'">
              <div style="display: flex; align-items: center; gap: 12px">
                <Avatar :style="{ backgroundColor: record.color }">{{ record.name[0] }}</Avatar>
                <div>
                  <div style="font-weight: 500">{{ record.name }}</div>
                  <div style="font-size: 12px; color: #8c8c8c">{{ record.exp }}</div>
                </div>
              </div>
            </template>
            <template v-else-if="column.key === 'status'">
              <Tag color="green" v-if="record.status === 'active'">在岗</Tag>
              <Tag color="default" v-else>休息</Tag>
            </template>
            <template v-else-if="column.key === 'rating'"> ⭐ {{ record.rating }} </template>
            <template v-else-if="column.key === 'income'"> ¥{{ record.income.toLocaleString() }} </template>
            <template v-else-if="column.key === 'action'">
              <a style="color: var(--ant-primary-color)">查看详情</a>
            </template>
          </template>
        </Table>
      </Card>
    </div>

    <!-- Event View -->
    <div v-else>
      <div class="event-notice">
        <h3>🎯 赛事服务预约</h3>
        <p>您可以为即将开始的比赛预约球童服务。请提前24小时提交需求。</p>
      </div>

      <Card title="申请球童服务" :bordered="false" class="request-card">
        <Form layout="vertical">
          <Row :gutter="24">
            <Col :span="12">
              <Form.Item label="选择赛事">
                <Select v-model:value="formState.tournament">
                  <Select.Option value="2026 新年邀请赛 (1月25日)">2026 新年邀请赛 (1月25日)</Select.Option>
                  <Select.Option value="商会月赛 (2月1日)">商会月赛 (2月1日)</Select.Option>
                </Select>
              </Form.Item>
            </Col>
            <Col :span="12">
              <Form.Item label="所需球童人数">
                <Input type="number" v-model:value="formState.count" />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item label="特殊要求">
            <Input.TextArea v-model:value="formState.requirements" placeholder="例如：需要懂英语的球童、需要经验丰富者等" :rows="4" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" @click="submitRequest">提交预约申请</Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue';

  import { ArrowUpOutlined, SearchOutlined } from '@ant-design/icons-vue';
  import { Avatar, Button, Card, Col, Form, Input, Row, Select, Statistic, Table, Tag, message } from 'ant-design-vue';
  import { storeToRefs } from 'pinia';

  import { useMerchantStore } from '@/stores/useMerchantStore';

  const merchantStore = useMerchantStore();
  const { roleType } = storeToRefs(merchantStore);

  // Course View Data
  const caddieColumns = [
    { title: '球童', dataIndex: 'name', key: 'name' },
    { title: '工号', dataIndex: 'id', key: 'id' },
    { title: '状态', dataIndex: 'status', key: 'status' },
    { title: '今日服务', dataIndex: 'services', key: 'services' },
    { title: '评分', dataIndex: 'rating', key: 'rating' },
    { title: '本月收入', dataIndex: 'income', key: 'income' },
    { title: '操作', key: 'action' },
  ];

  const caddies = [
    { key: '1', name: '小王', exp: '3年经验', id: 'C001', status: 'active', services: '3 场', rating: 4.9, income: 12800, color: '#1B4332' },
    { key: '2', name: '小李', exp: '5年经验', id: 'C002', status: 'active', services: '2 场', rating: 4.8, income: 15200, color: '#22C55E' },
    { key: '3', name: '小张', exp: '2年经验', id: 'C003', status: 'rest', services: '0 场', rating: 4.7, income: 8600, color: '#6366F1' },
  ];

  // Event View Form
  const formState = ref({
    tournament: '2026 新年邀请赛 (1月25日)',
    count: 10,
    requirements: '',
  });

  const submitRequest = () => {
    message.success('预约申请已提交');
  };
</script>

<style scoped>
  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;
  }
  .page-title {
    font-size: 24px;
    font-weight: 600;
    margin: 0;
  }
  .header-actions {
    display: flex;
    gap: 12px;
  }
  .stats-row {
    margin-bottom: 24px;
  }
  .trend.up {
    color: #3f8600;
    margin-top: 8px;
    font-size: 12px;
  }
  .filter-group {
    display: flex;
    gap: 8px;
  }
  .event-notice {
    background: #f8fafc;
    border-left: 4px solid #22c55e;
    padding: 16px;
    margin-bottom: 24px;
    border-radius: 4px;
  }
  .event-notice h3 {
    font-size: 16px;
    margin-bottom: 4px;
    font-weight: 600;
  }
  .event-notice p {
    color: #64748b;
    margin: 0;
  }
  .request-card {
    max-width: 800px;
  }
</style>
