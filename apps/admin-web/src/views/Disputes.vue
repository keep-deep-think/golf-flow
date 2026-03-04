<template>
  <div class="disputes-container">
    <Card title="纠纷处理" :bordered="false">
      <template #extra>
        <Badge :count="3" :offset="[10, 0]">
          <span class="text-red-500 font-bold">紧急待处理</span>
        </Badge>
      </template>

      <List item-layout="vertical" :data-source="disputes">
        <template #renderItem="{ item }">
          <List.Item>
            <template #actions>
              <Button type="primary">开始处理</Button>
              <Button>查看详情</Button>
            </template>
            <List.Item.Meta>
              <template #title>
                <Space>
                  <Tag :color="item.priority === 'high' ? 'red' : item.priority === 'medium' ? 'orange' : 'blue'">
                    {{ item.priority === 'high' ? '高优先级' : item.priority === 'medium' ? '中优先级' : '低优先级' }}
                  </Tag>
                  <span class="font-bold">{{ item.title }} ({{ item.id }})</span>
                </Space>
              </template>
              <template #description>
                <div class="dispute-info">
                  <span>投诉人: {{ item.reporter }}</span>
                  <span style="margin-left: 24px">时间: {{ item.time }}</span>
                </div>
                <div class="dispute-desc" style="margin-top: 8px">
                  {{ item.desc }}
                </div>
              </template>
            </List.Item.Meta>
          </List.Item>
        </template>
      </List>
    </Card>
  </div>
</template>

<script setup lang="ts">
  import { Badge, Button, Card, List, Space, Tag } from 'ant-design-vue';

  const disputes = [
    {
      id: '#GF20260127001',
      title: '订单异常投诉',
      reporter: '陆先生',
      time: '20分钟前',
      priority: 'high',
      desc: '服务态度差，强制消费',
    },
    {
      id: '#GF20260119005',
      title: '球员退款申请仲裁',
      reporter: '陈教练',
      time: '2小时前',
      priority: 'medium',
      desc: '由于场地设施损坏导致受伤，申请退还报名费',
    },
    {
      id: '#GF20260118002',
      title: '比分记录纠纷',
      reporter: '王女士',
      time: '昨天',
      priority: 'low',
      desc: '比赛成绩录入错误，申请人工复核',
    },
  ];
</script>

<style scoped>
  .dispute-info {
    color: #8c8c8c;
    font-size: 12px;
  }
  .dispute-desc {
    color: #262626;
  }
</style>
