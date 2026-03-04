<template>
  <div class="dashboard-container">
    <div class="page-header">
      <h2 class="page-title">数据概览</h2>
      <Space>
        <span class="date-text">{{ currentDate }}</span>
      </Space>
    </div>

    <!-- 球场视角统计 -->
    <div v-if="roleType === 'course'" class="stats-grid">
      <Row :gutter="16">
        <Col :span="6">
          <Card bordered :body-style="{ padding: '20px' }">
            <Statistic title="今日收入" :value="128500" prefix="¥" :precision="2" />
            <div class="trend up"><ArrowUpOutlined /> 12.5% 较昨日</div>
          </Card>
        </Col>
        <Col :span="6">
          <Card bordered :body-style="{ padding: '20px' }">
            <Statistic title="今日场次" :value="86" />
            <div class="trend up"><ArrowUpOutlined /> 8 较昨日</div>
          </Card>
        </Col>
        <Col :span="6">
          <Card bordered :body-style="{ padding: '20px' }">
            <Statistic title="活跃会员" :value="1234" />
            <div class="trend up"><ArrowUpOutlined /> 3.2%</div>
          </Card>
        </Col>
        <Col :span="6">
          <Card bordered :body-style="{ padding: '20px' }">
            <Statistic title="进行中赛事" :value="3" />
            <div class="trend"><TeamOutlined /> 共 72 人参赛</div>
          </Card>
        </Col>
      </Row>
    </div>

    <!-- 赛事视角统计 -->
    <div v-else class="stats-grid">
      <Row :gutter="16">
        <Col :span="6">
          <Card bordered :body-style="{ padding: '20px' }">
            <Statistic title="本月赛事收入" :value="86200" prefix="¥" :precision="2" />
            <div class="trend up"><ArrowUpOutlined /> 18.5%</div>
          </Card>
        </Col>
        <Col :span="6">
          <Card bordered :body-style="{ padding: '20px' }">
            <Statistic title="举办赛事数" :value="12" />
            <div class="trend up"><ArrowUpOutlined /> 3 较上月</div>
          </Card>
        </Col>
        <Col :span="6">
          <Card bordered :body-style="{ padding: '20px' }">
            <Statistic title="参赛总人次" :value="856" />
            <div class="trend up"><ArrowUpOutlined /> 15.8%</div>
          </Card>
        </Col>
        <Col :span="6">
          <Card bordered :body-style="{ padding: '20px' }">
            <Statistic title="平均好评率" value="96%" />
            <div class="trend">⭐ 4.8分</div>
          </Card>
        </Col>
      </Row>
    </div>

    <!-- 今日赛事表格 -->
    <Card title="今日赛事" class="table-card" style="margin-top: 24px">
      <template #extra>
        <Space>
          <Button type="link" @click="loadData" :loading="loading">
            <template #icon><ReloadOutlined /></template>
            刷新
          </Button>
          <router-link to="/tournament">查看全部</router-link>
        </Space>
      </template>
      <Table :columns="columns" :dataSource="dataSource" :pagination="false" :loading="loading">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'type'">
            {{ typeMap[record.type] || record.type }}
          </template>
          <template v-else-if="column.key === 'status'">
            <Tag color="#22C55E" v-if="record.status === 'processing'">进行中</Tag>
            <Tag color="#9CA3AF" v-else-if="record.status === 'completed'">已结束</Tag>
            <Tag color="#F97316" v-else>待开始</Tag>
          </template>
          <template v-else-if="column.key === 'action'">
            <Space>
              <a style="color: var(--ant-primary-color)">查看排行</a>
              <Popconfirm v-if="record.status !== 'completed'" title="确定要结束这场赛事吗？" @confirm="handleFinish(record)">
                <a style="color: #ff4d4f">结束赛事</a>
              </Popconfirm>
            </Space>
          </template>
        </template>
      </Table>
    </Card>
  </div>
</template>

<script setup lang="ts">
  import { onMounted, ref } from 'vue';

  import { ArrowUpOutlined, ReloadOutlined, TeamOutlined } from '@ant-design/icons-vue';
  import { Button, Card, Col, Popconfirm, Row, Space, Statistic, Table, Tag, message } from 'ant-design-vue';
  import dayjs from 'dayjs';
  import { storeToRefs } from 'pinia';

  import { fetchTournaments, updateTournamentStatus } from '@/api/tournament';
  import { useMerchantStore } from '@/stores/useMerchantStore';

  const merchantStore = useMerchantStore();
  const { roleType } = storeToRefs(merchantStore);

  const currentDate = dayjs().format('YYYY年MM月DD日 dddd');

  const typeMap: Record<string, string> = {
    STROKE: '比杆赛',
    MATCH: '比洞赛',
    SCRAMBLE: '最佳球位',
  };

  // 列表数据
  const columns = [
    { title: '赛事名称', dataIndex: 'name', key: 'name' },
    { title: '开始时间', dataIndex: 'startTime', key: 'startTime' },
    { title: '比赛方式', dataIndex: 'type', key: 'type' },
    { title: '人数', dataIndex: 'participantInfo', key: 'participants' },
    { title: '状态', dataIndex: 'status', key: 'status' },
    { title: '操作', key: 'action' },
  ];

  const dataSource = ref<any[]>([]);
  const loading = ref(false);

  const loadData = async () => {
    try {
      loading.value = true;
      const res: any = await fetchTournaments();
      // 这里假设后端直接返回数组，或者是 { code: 0, data: [] } 格式，需根据实际情况适配
      const list = Array.isArray(res) ? res : res.data || [];
      dataSource.value = list.map((item: any) => ({
        ...item,
        key: item.id,
        participantInfo: `${item.currentParticipants}/${item.maxParticipants}人`,
        // 格式化时间
        startTime: dayjs(item.startTime).format('YYYY-MM-DD HH:mm'),
        // 临时逻辑：根据时间推算状态（假设比赛时长 5 小时）
        // 如果后端 status 已经是 COMPLETED，则保持 COMPLETED
        status: (() => {
          if (item.status === 'COMPLETED' || item.status === 'CANCELLED') return 'completed';

          const start = dayjs(item.startTime);
          const end = start.add(5, 'hour');
          const now = dayjs();

          // 如果后端不是 COMPLETED，但时间已经过了，显示为 COMPLETED?
          // 或者这里只处理 "Processing"?
          // 既然我们在后端做了排序，最好尽量尊重后端，但为了 "Dynamic Status"，我们保留时间判断
          if (now.isAfter(end)) return 'completed';
          if (now.isAfter(start)) return 'processing';

          return 'pending'; // 统一 defaults 为 pending
        })(),
      }));
    } catch (err) {
      console.error(err);
    } finally {
      loading.value = false;
    }
  };

  onMounted(() => {
    loadData();
  });

  const handleFinish = async (record: any) => {
    try {
      await updateTournamentStatus(record.id, 'COMPLETED');
      message.success('赛事已结束');
      loadData();
    } catch (err) {
      console.error(err);
    }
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
  .date-text {
    color: #8c8c8c;
    margin-right: 12px;
  }
  .trend {
    margin-top: 8px;
    font-size: 12px;
    color: #8c8c8c;
  }
  .trend.up {
    color: #3f8600;
  }
</style>
