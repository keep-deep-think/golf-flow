<template>
  <div class="dashboard-container">
    <Row :gutter="16">
      <Col v-for="item in stats" :key="item.title" :span="6">
        <Card :bordered="false" class="stat-card">
          <Statistic :title="item.title" :value="item.value" :precision="item.prefix === '¥' ? 2 : 0" :value-style="{ color: item.color || '#3f8600' }" :prefix="item.prefix">
            <template v-if="item.trend" #suffix>
              <span class="trend-text" :class="item.trend">
                <component :is="item.trend === 'up' ? ArrowUpOutlined : ArrowDownOutlined" />
                {{ item.percentage }}
              </span>
            </template>
          </Statistic>
        </Card>
      </Col>
    </Row>

    <Row :gutter="16" style="margin-top: 24px">
      <Col :span="16">
        <Card title="待办事项" :bordered="false">
          <List item-layout="horizontal" :data-source="messages">
            <template #renderItem="{ item }">
              <List.Item>
                <template #actions>
                  <a key="list-loadmore-edit">处理</a>
                </template>
                <List.Item.Meta :description="`提交时间: ${item.time}`">
                  <template #title>
                    <Tag :color="item.type === 'audit' ? 'blue' : item.type === 'dispute' ? 'error' : 'success'">
                      {{ item.type === 'audit' ? '审核' : item.type === 'dispute' ? '纠纷' : '财务' }}
                    </Tag>
                    <span style="margin-left: 8px">{{ item.title }}</span>
                  </template>
                </List.Item.Meta>
              </List.Item>
            </template>
          </List>
        </Card>
      </Col>
      <Col :span="8">
        <Card title="系统状态" :bordered="false">
          <div class="status-item">
            <div class="status-label">服务器负载</div>
            <div class="status-value success">正常 (12%)</div>
          </div>
          <div class="status-item">
            <div class="status-label">API 响应时间</div>
            <div class="status-value primary">45ms</div>
          </div>
          <div class="version-info" style="margin-top: 40px">
            <div class="label text-slate-400 text-xs">当前版本</div>
            <div class="value font-bold">GolfFlow Admin v2.1.0</div>
          </div>
        </Card>
      </Col>
    </Row>
  </div>
</template>

<script setup lang="ts">
  import { ArrowDownOutlined, ArrowUpOutlined } from '@ant-design/icons-vue';
  import { Card, Col, List, Row, Statistic, Tag } from 'ant-design-vue';

  const stats = [
    { title: '今日营收', value: 12840, prefix: '¥', trend: 'up', percentage: '12.5%' },
    { title: '活跃球员', value: 1208, trend: 'up', percentage: '5.2%' },
    { title: '待审核申请', value: 14, color: '#fa8c16' },
    { title: '待处理纠纷', value: 3, color: '#cf1322' },
  ];

  const messages = [
    { title: '海南蓝湾高尔夫球会 申请入驻', time: '10:30', type: 'audit' },
    { title: '用户 李先生 投诉 阳光高尔夫', time: '09:15', type: 'dispute' },
    { title: '深大高尔夫俱乐部 申请提现 ¥50,000', time: '昨天', type: 'finance' },
  ];
</script>

<style scoped>
  .stat-card {
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03);
  }
  .trend-text {
    font-size: 14px;
  }
  .trend-text.up {
    color: #3f8600;
  }
  .trend-text.down {
    color: #cf1322;
  }

  .status-item {
    display: flex;
    justify-content: space-between;
    margin-bottom: 16px;
  }
  .status-value.success {
    color: #52c41a;
  }
  .status-value.primary {
    color: #1890ff;
  }
</style>
