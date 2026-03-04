<template>
  <div class="finance-container">
    <div class="page-header">
      <h2 class="page-title">财务中心</h2>
      <Space>
        <Button>
          <template #icon><DownloadOutlined /></template> 导出报表
        </Button>
        <Button type="primary">
          <template #icon><BankOutlined /></template> 申请提现
        </Button>
      </Space>
    </div>

    <!-- Stats -->
    <Row :gutter="16" class="stats-row">
      <Col :span="8">
        <Card bordered>
          <Statistic title="账户余额" :value="256000" prefix="¥" :precision="2" />
          <div class="trend">可提现 ¥200,000</div>
        </Card>
      </Col>
      <Col :span="8">
        <Card bordered>
          <Statistic title="本月收入" :value="128500" prefix="¥" :precision="2" />
          <div class="trend up"><ArrowUpOutlined /> 12.5%</div>
        </Card>
      </Col>
      <Col :span="8">
        <Card bordered>
          <Statistic title="待结算" :value="56000" prefix="¥" :precision="2" />
          <div class="trend">结算日: 每周三</div>
        </Card>
      </Col>
    </Row>

    <!-- Transactions -->
    <Card class="table-card" :bordered="false" title="最近交易">
      <Table :columns="columns" :dataSource="data">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'amount'">
            <span :style="{ color: record.amount > 0 ? '#22C55E' : '#1F2937', fontWeight: 'bold' }">
              {{ record.amount > 0 ? '+' : '' }}¥{{ Math.abs(record.amount).toLocaleString() }}
            </span>
          </template>
          <template v-else-if="column.key === 'status'">
            <Tag color="green" v-if="record.status === 'completed'">
              {{ record.out ? '已支出' : '已入账' }}
            </Tag>
            <Tag color="orange" v-else>处理中</Tag>
          </template>
        </template>
      </Table>
    </Card>
  </div>
</template>

<script setup lang="ts">
  import { ArrowUpOutlined, BankOutlined, DownloadOutlined } from '@ant-design/icons-vue';
  import { Button, Card, Col, Row, Space, Statistic, Table, Tag } from 'ant-design-vue';

  const columns = [
    { title: '时间', dataIndex: 'time', key: 'time' },
    { title: '类型', dataIndex: 'type', key: 'type' },
    { title: '摘要', dataIndex: 'summary', key: 'summary' },
    { title: '金额', dataIndex: 'amount', key: 'amount' },
    { title: '状态', dataIndex: 'status', key: 'status' },
  ];

  const data = [
    {
      key: '1',
      time: '2026-01-20 09:30',
      type: '场地费',
      summary: '张总 - 4人 18洞',
      amount: 2800,
      status: 'completed',
    },
    {
      key: '2',
      time: '2026-01-20 08:15',
      type: '赛事分账',
      summary: '新年邀请赛 - 预付款',
      amount: 15000,
      status: 'completed',
    },
    {
      key: '3',
      time: '2026-01-19 18:00',
      type: '球童费',
      summary: '球童小王(C001) - 结算',
      amount: -200,
      status: 'completed',
      out: true,
    },
    {
      key: '4',
      time: '2026-01-18 10:00',
      type: '提现',
      summary: '提现至对公账户',
      amount: -50000,
      status: 'processing',
      out: true,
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
  .stats-row {
    margin-bottom: 24px;
  }
  .trend {
    margin-top: 8px;
    color: #8c8c8c;
    font-size: 12px;
  }
  .trend.up {
    color: #3f8600;
  }
</style>
