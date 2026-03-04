<template>
  <div class="booking-container">
    <div class="page-header">
      <h2 class="page-title">预订管理</h2>
      <Button type="primary" @click="showAddBooking"> <PlusOutlined /> 新建预订 </Button>
    </div>

    <Row :gutter="16">
      <Col :span="16">
        <!-- T-Time 库存看板 -->
        <Card title="T-Time 看板" class="calendar-card">
          <Calendar :fullscreen="false" />
          <div class="legend">
            <Badge status="success" text="充足" />
            <Badge status="warning" text="紧张" />
            <Badge status="error" text="已满" />
          </div>
        </Card>
      </Col>
      <Col :span="8">
        <!-- 待处理订单 -->
        <Card title="待处理预订" class="pending-card">
          <div class="pending-item" v-for="i in 3" :key="i">
            <div class="header">
              <span class="time"><ClockCircleOutlined /> 09:{{ i }}0</span>
              <Tag color="orange">待确认</Tag>
            </div>
            <div class="info"><UserOutlined /> 王先生 (4人)</div>
            <div class="actions">
              <Button type="primary" size="small">确认</Button>
              <Button size="small">拒绝</Button>
            </div>
          </div>
        </Card>
      </Col>
    </Row>

    <!-- 订单列表 -->
    <Card title="今日预订列表" style="margin-top: 24px">
      <Table :columns="columns" :dataSource="bookings">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'status'">
            <Tag color="green" v-if="record.status === 'confirmed'">已确认</Tag>
            <Tag color="orange" v-else>待支付</Tag>
          </template>
          <template v-else-if="column.key === 'action'">
            <a style="margin-right: 8px">详情</a>
            <a style="color: red">取消</a>
          </template>
        </template>
      </Table>
    </Card>
  </div>
</template>

<script setup lang="ts">
  import { ClockCircleOutlined, PlusOutlined, UserOutlined } from '@ant-design/icons-vue';
  import { Badge, Button, Calendar, Card, Col, Row, Table, Tag, message } from 'ant-design-vue';

  const showAddBooking = () => {
    message.info('新建预订弹窗 (待实现)');
  };

  // Fake Booking Data
  const bookings = [
    {
      key: '1',
      time: '08:00',
      name: '张总',
      contact: '138****0000',
      status: 'confirmed',
      players: 4,
    },
    {
      key: '2',
      time: '08:10',
      name: '李先生',
      contact: '139****1111',
      status: 'pending',
      players: 3,
    },
  ];

  const columns = [
    { title: 'T-Time', dataIndex: 'time', key: 'time' },
    { title: '预订人', dataIndex: 'name', key: 'name' },
    { title: '联系方式', dataIndex: 'contact', key: 'contact' },
    { title: '人数', dataIndex: 'players', key: 'players' },
    { title: '状态', dataIndex: 'status', key: 'status' },
    { title: '操作', key: 'action' },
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
  .calendar-card {
    height: 100%;
  }
  .pending-item {
    border-bottom: 1px solid #f0f0f0;
    padding: 12px 0;
  }
  .pending-item:last-child {
    border-bottom: none;
  }
  .pending-item .header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 8px;
  }
  .pending-item .info {
    color: #666;
    margin-bottom: 8px;
  }
  .pending-item .actions {
    display: flex;
    gap: 8px;
  }
</style>
