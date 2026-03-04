<template>
  <div class="finance-container">
    <Row :gutter="16">
      <Col v-for="item in stats" :key="item.title" :span="8">
        <Card :bordered="false">
          <Statistic :title="item.title" :value="item.value" :precision="item.precision" :prefix="item.prefix" :suffix="item.suffix" :value-style="{ color: item.color }" />
        </Card>
      </Col>
    </Row>

    <Card title="提现审核" :bordered="false" style="margin-top: 24px">
      <Table :dataSource="withdraws" :columns="columns">
        <template #bodyCell="{ column, record, text }">
          <template v-if="column.key === 'amount' || column.key === 'actual'">
            <span>¥ {{ text.toLocaleString() }}</span>
          </template>
          <template v-else-if="column.key === 'status'">
            <Tag color="processing">待处理</Tag>
          </template>
          <template v-else-if="column.key === 'action'">
            <Button type="primary" size="small">打款</Button>
          </template>
        </template>
      </Table>
    </Card>
  </div>
</template>

<script setup lang="ts">
  import { Button, Card, Col, Row, Space, Statistic, Table, Tag } from 'ant-design-vue';

  const stats = [
    { title: '平台累计收入 (服务费)', value: 125600, precision: 2, color: '#1890ff', prefix: '¥' },
    { title: '当前沉淀资金 (监管账户)', value: 856400, precision: 2, prefix: '¥' },
    { title: '待处理提现', value: 12, suffix: '笔', color: '#fa8c16' },
  ];

  const withdraws = [
    {
      key: '1',
      merchant: '深大高尔夫俱乐部',
      amount: 50000,
      fee: 2,
      actual: 49998,
      bank: '招商银行 (8888)',
      time: '10:30',
      status: 'pending',
    },
    {
      key: '2',
      merchant: '精英赛事管理',
      amount: 12000,
      fee: 2,
      actual: 11998,
      bank: '工商银行 (6666)',
      time: '09:15',
      status: 'pending',
    },
  ];

  const columns = [
    { title: '商户', dataIndex: 'merchant', key: 'merchant' },
    { title: '申请金额', dataIndex: 'amount', key: 'amount' },
    { title: '手续费', dataIndex: 'fee', key: 'fee' },
    { title: '实际打款', dataIndex: 'actual', key: 'actual' },
    { title: '账户信息', dataIndex: 'bank', key: 'bank' },
    { title: '时间', dataIndex: 'time', key: 'time' },
    { title: '状态', dataIndex: 'status', key: 'status' },
    { title: '操作', key: 'action' },
  ];
</script>

<style scoped></style>
