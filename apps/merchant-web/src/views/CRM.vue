<template>
  <div class="crm-container">
    <div v-if="roleType === 'course'">
      <div class="page-header">
        <h2 class="page-title">会员管理</h2>
        <div class="header-actions">
          <Input placeholder="搜索会员..." style="width: 240px" prefix-icon="search">
            <template #prefix><SearchOutlined /></template>
          </Input>
          <Button type="primary">+ 添加会员</Button>
        </div>
      </div>

      <!-- Stats -->
      <Row :gutter="16" class="stats-row">
        <Col :span="6">
          <Card bordered>
            <Statistic title="总会员数" :value="2458" />
          </Card>
        </Col>
        <Col :span="6">
          <Card bordered>
            <Statistic title="本月新增" :value="156" />
            <div class="trend up"><ArrowUpOutlined /> 23%</div>
          </Card>
        </Col>
        <Col :span="6">
          <Card bordered>
            <Statistic title="活跃会员" :value="1234" />
          </Card>
        </Col>
        <Col :span="6">
          <Card bordered>
            <Statistic title="平均差点" :value="14.2" :precision="1" />
          </Card>
        </Col>
      </Row>

      <!-- Member Table -->
      <Card class="table-card" :bordered="false">
        <Table :columns="columns" :dataSource="data">
          <template #bodyCell="{ column, record }">
            <template v-if="column.key === 'name'">
              <div style="display: flex; align-items: center; gap: 12px">
                <Avatar :style="{ backgroundColor: record.avatarColor }">{{ record.name[0] }}</Avatar>
                <div>
                  <div style="font-weight: 500">{{ record.name }}</div>
                  <div style="font-size: 12px; color: #8c8c8c">{{ record.phone }}</div>
                </div>
              </div>
            </template>
            <template v-else-if="column.key === 'level'">
              <Tag color="gold" v-if="record.level === 'gold'">黄金</Tag>
              <Tag color="cyan" v-else-if="record.level === 'platinum'">铂金</Tag>
              <Tag color="green" v-else>普通</Tag>
            </template>
            <template v-else-if="column.key === 'spending'"> ¥{{ record.spending.toLocaleString() }} </template>
            <template v-else-if="column.key === 'action'">
              <a style="color: var(--ant-primary-color)">查看画像</a>
            </template>
          </template>
        </Table>
      </Card>
    </div>

    <div v-else class="restricted-access">
      <Result status="403" title="访问受限" sub-title="会员管理功能仅供球场方使用">
        <template #extra>
          <Button type="primary" @click="$router.push('/')">返回概览</Button>
        </template>
      </Result>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ArrowUpOutlined, SearchOutlined } from '@ant-design/icons-vue';
  import { Avatar, Button, Card, Col, Input, Result, Row, Statistic, Table, Tag } from 'ant-design-vue';
  import { storeToRefs } from 'pinia';

  import { useMerchantStore } from '@/stores/useMerchantStore';

  const merchantStore = useMerchantStore();
  const { roleType } = storeToRefs(merchantStore);

  const columns = [
    { title: '会员', dataIndex: 'name', key: 'name' },
    { title: '等级', dataIndex: 'level', key: 'level' },
    { title: '差点', dataIndex: 'handicap', key: 'handicap' },
    { title: '场次', dataIndex: 'rounds', key: 'rounds' },
    { title: '消费', dataIndex: 'spending', key: 'spending' },
    { title: '操作', key: 'action' },
  ];

  const data = [
    {
      key: '1',
      name: '张总',
      phone: '138****8888',
      avatarColor: '#22C55E', // Accent green
      level: 'gold',
      handicap: 12.5,
      rounds: 28,
      spending: 86500,
    },
    {
      key: '2',
      name: '李总',
      phone: '139****6666',
      avatarColor: '#1B4332', // Primary
      level: 'platinum',
      handicap: 8.2,
      rounds: 52,
      spending: 158200,
    },
    {
      key: '3',
      name: '王董',
      phone: '135****9999',
      avatarColor: '#6366F1', // Indigo
      level: 'normal',
      handicap: 15.0,
      rounds: 12,
      spending: 32800,
    },
  ];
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
  .table-card {
    border-radius: 8px;
  }
  .restricted-access {
    padding-top: 100px;
  }
</style>
