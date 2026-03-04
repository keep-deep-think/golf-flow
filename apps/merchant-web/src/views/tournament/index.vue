<template>
  <div class="tournament-container">
    <div class="page-header">
      <h2 class="page-title">赛事管理</h2>
      <Button type="primary" @click="handleCreate">创建赛事</Button>
    </div>

    <div v-if="roleType === 'course'" class="role-hint"><EnvironmentOutlined /> 赛事视角：管理您创建的赛事，可选择不同球场举办</div>

    <!-- 快速创建 -->
    <div class="section-card">
      <h3 style="margin-bottom: 16px; font-weight: 600">快速创建</h3>
      <Row :gutter="24">
        <Col :span="8">
          <div :class="['create-card', 'active']" @click="handleCreateWithType('STROKE')">
            <TrophyOutlined class="icon" />
            <div class="title">比杆赛</div>
            <div class="desc">最常用的比赛形式</div>
          </div>
        </Col>
        <Col :span="8">
          <div class="create-card" @click="handleCreateWithType('MATCH')">
            <AimOutlined class="icon" />
            <div class="title">比洞赛</div>
            <div class="desc">按洞计分</div>
          </div>
        </Col>
        <Col :span="8">
          <div class="create-card" @click="handleCreateWithType('SCRAMBLE')">
            <TeamOutlined class="icon" />
            <div class="title">最佳球位</div>
            <div class="desc">团队协作</div>
          </div>
        </Col>
      </Row>
    </div>

    <div class="ai-banner">
      <div>
        <div class="title">
          <RobotOutlined />
          AI 智能排组
        </div>
        <div class="desc">根据差点、历史成绩及社交关系自动分组</div>
      </div>
      <Button ghost @click="handlePairing">开始排组</Button>
    </div>

    <!-- 所有赛事列表 -->
    <Card title="所有赛事" class="table-card">
      <List item-layout="horizontal" :data-source="tournaments" :loading="loading">
        <template #renderItem="{ item }">
          <List.Item>
            <template #actions>
              <Button type="primary" size="small" v-if="item.status === 'processing'">裁判面板</Button>
              <Button size="small" v-if="item.status === 'processing'">查看排行</Button>
              <Button size="small" @click="handleViewGroups(item)">查看分组</Button>
              <Button type="primary" size="small" v-if="item.status === 'pending'">编辑赛事</Button>
              <Button size="small" v-if="item.status === 'pending' || item.status === 'processing'" @click="handleMockSignup(item)"> 模拟报名 (+72) </Button>
              <Popconfirm v-if="item.status !== 'completed'" title="确定要结束这场赛事吗？" @confirm="handleFinish(item)">
                <a style="color: #ff4d4f; margin-left: 8px">结束赛事</a>
              </Popconfirm>
            </template>
            <List.Item.Meta>
              <template #title>
                <Space>
                  <span style="font-weight: 600">{{ item.name }}</span>
                  <Tag color="blue">{{ typeMap[item.type] || item.type }}</Tag>
                </Space>
              </template>
              <template #description>
                <Space :size="16">
                  <span>{{ item.startTime }}</span>
                  <span>{{ item.currentParticipants }}/{{ item.maxParticipants }}人</span>
                  <Tag color="#22C55E" v-if="item.status === 'processing'">进行中</Tag>
                  <Tag color="#9CA3AF" v-else-if="item.status === 'completed'">已结束</Tag>
                  <Tag color="#F97316" v-else>待开始</Tag>
                </Space>
              </template>
            </List.Item.Meta>
          </List.Item>
        </template>
      </List>
    </Card>

    <!-- 分组结果弹窗 -->
    <Modal v-model:open="groupModalVisible" title="分组表" width="800px" :footer="null">
      <Table :dataSource="groupList" :pagination="false" rowKey="id" :scroll="{ y: 500 }">
        <Table.Column title="组号" dataIndex="groupIndex" width="80px" />
        <Table.Column title="出发洞号" dataIndex="startHole" width="100px">
          <template #default="{ text }">{{ text }}号洞</template>
        </Table.Column>
        <Table.Column title="球员名单">
          <template #default="{ record }">
            <Space :size="16" wrap>
              <div v-for="p in record.players" :key="p.id" style="min-width: 120px">
                <span style="font-weight: 500">{{ p.name }}</span>
                <span style="color: #9ca3af; font-size: 12px; margin-left: 4px">(HCP: {{ p.handicap }})</span>
              </div>
            </Space>
          </template>
        </Table.Column>
      </Table>
    </Modal>

    <!-- 引用提取出来的创建赛事组件 -->
    <CreateTournamentModal v-model:open="createModalVisible" :initialType="createDefaultType" @success="loadData" />
  </div>
</template>

<script setup lang="ts">
  import { onMounted, ref } from 'vue';

  import { AimOutlined, EnvironmentOutlined, PlusOutlined, RobotOutlined, TeamOutlined, TrophyOutlined } from '@ant-design/icons-vue';
  import { Button, Card, Col, List, Modal, Popconfirm, Row, Space, Table, Tag, message } from 'ant-design-vue';
  import dayjs from 'dayjs';
  import { storeToRefs } from 'pinia';

  import CreateTournamentModal from '@/components/tournament/CreateTournamentModal.vue';

  import { autoPairing, fetchTournamentGroups, fetchTournaments, mockParticipants, updateTournamentStatus } from '@/api/tournament';
  import { useMerchantStore } from '@/stores/useMerchantStore';

  const merchantStore = useMerchantStore();
  const { roleType } = storeToRefs(merchantStore);

  // 创建赛事相关
  const createModalVisible = ref(false);
  const createDefaultType = ref('STROKE');

  const handleCreate = () => {
    createDefaultType.value = 'STROKE';
    createModalVisible.value = true;
  };

  // 快速创建点击
  const handleCreateWithType = (type: string) => {
    createDefaultType.value = type;
    createModalVisible.value = true;
  };

  // 分组相关逻辑
  const groupModalVisible = ref(false);
  const groupList = ref([]);
  const selectedTournamentId = ref<number | null>(null);

  const handlePairing = () => {
    const target = tournaments.value.find((t) => t.currentParticipants > 0 && t.status !== 'completed');
    if (!target) {
      message.warning('当前没有已报名且未结束的赛事');
      return;
    }

    selectedTournamentId.value = target.id;

    Modal.confirm({
      title: '确认排组',
      content: `确定要对赛事 "${target.name}" (${target.currentParticipants}人) 进行 AI 智能排组吗？`,
      onOk: async () => {
        try {
          message.loading({ content: '正在智能排组中...', key: 'pairing' });
          await autoPairing(target.id);
          message.success({ content: '排组完成！', key: 'pairing' });

          await showGroupModal(target.id);
        } catch (err) {
          console.error(err);
        }
      },
    });
  };

  const showGroupModal = async (id: number) => {
    try {
      const res: any = await fetchTournamentGroups(id);
      groupList.value = Array.isArray(res) ? res : res.data || [];
      groupModalVisible.value = true;
    } catch (err) {
      console.error(err);
    }
  };

  const handleViewGroups = (item: any) => {
    showGroupModal(item.id);
  };

  const tournaments = ref<any[]>([]);
  const loading = ref(false);

  const typeMap: Record<string, string> = {
    STROKE: '比杆赛',
    MATCH: '比洞赛',
    SCRAMBLE: '最佳球位',
  };

  const loadData = async () => {
    try {
      loading.value = true;
      const res: any = await fetchTournaments();
      const list = Array.isArray(res) ? res : res.data || [];

      tournaments.value = list.map((item: any) => ({
        ...item,
        startTime: dayjs(item.startTime).format('YYYY-MM-DD HH:mm'),
        status: (() => {
          if (item.status === 'COMPLETED' || item.status === 'CANCELLED') return 'completed';
          const start = dayjs(item.startTime);
          const end = start.add(5, 'hour');
          const now = dayjs();
          if (now.isAfter(end)) return 'completed';
          if (now.isAfter(start)) return 'processing';
          return 'pending';
        })(),
      }));
    } catch (err) {
      console.error(err);
    } finally {
      loading.value = false;
    }
  };

  const handleFinish = async (item: any) => {
    try {
      await updateTournamentStatus(item.id, 'COMPLETED');
      message.success('赛事已结束');
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleMockSignup = async (item: any) => {
    try {
      loading.value = true;
      await mockParticipants(item.id, 72);
      message.success('模拟报名成功，增加 72 人');
      loadData();
    } catch (err) {
      console.error(err);
    } finally {
      loading.value = false;
    }
  };

  onMounted(() => {
    loadData();
  });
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
  .role-hint {
    background: #f8fafc;
    border-left: 4px solid #1b4332;
    padding: 12px 16px;
    border-radius: 8px;
    margin-bottom: 24px;
    color: #64748b;
  }
  .section-card {
    margin-bottom: 24px;
    border-radius: 16px;
    box-shadow:
      0 1px 2px 0 rgba(0, 0, 0, 0.03),
      0 1px 6px -1px rgba(0, 0, 0, 0.02),
      0 2px 4px 0 rgba(0, 0, 0, 0.02);
  }

  .create-card {
    border: 2px solid #e2e8f0;
    border-radius: 12px;
    padding: 24px;
    text-align: center;
    cursor: pointer;
    transition: all 0.3s;
  }
  .create-card:hover {
    border-color: #1b4332;
    background: #f0fdf4;
  }
  .create-card.active {
    border-color: #1b4332;
  }
  .create-card .icon {
    font-size: 32px;
    margin-bottom: 8px;
    color: #1b4332;
  }
  .create-card .title {
    font-weight: 600;
    font-size: 16px;
    margin-bottom: 4px;
  }
  .create-card .desc {
    font-size: 12px;
    color: #94a3b8;
  }

  .ai-banner {
    background: linear-gradient(135deg, #1b4332, #2d6a4f);
    border-radius: 16px;
    padding: 24px;
    margin-bottom: 24px;
    color: white;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .ai-banner .title {
    font-size: 18px;
    font-weight: 600;
    margin-bottom: 4px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .ai-banner .desc {
    opacity: 0.8;
    font-size: 14px;
  }
</style>
