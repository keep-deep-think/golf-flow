<template>
  <Modal :open="open" title="创建新赛事" :confirmLoading="confirmLoading" @ok="handleOk" @cancel="handleCancel" width="600px">
    <Form ref="formRef" :model="formState" :rules="rules" layout="vertical" name="create_tournament_modal">
      <Form.Item name="name" label="赛事名称">
        <Input v-model:value="formState.name" placeholder="请输入赛事名称" />
      </Form.Item>

      <Row :gutter="16">
        <Col :span="12">
          <Form.Item name="startTime" label="开始时间">
            <DatePicker v-model:value="formState.startTime" show-time format="YYYY-MM-DD HH:mm" style="width: 100%" placeholder="选择时间" />
          </Form.Item>
        </Col>
        <Col :span="12">
          <Form.Item name="type" label="赛事类型">
            <Select v-model:value="formState.type" placeholder="请选择">
              <Select.Option value="STROKE">比杆赛</Select.Option>
              <Select.Option value="MATCH">比洞赛</Select.Option>
              <Select.Option value="SCRAMBLE">最佳球位</Select.Option>
            </Select>
          </Form.Item>
        </Col>
      </Row>

      <Form.Item name="maxParticipants" label="最大参赛人数">
        <InputNumber v-model:value="formState.maxParticipants" style="width: 100%" placeholder="请输入人数" :min="1" />
      </Form.Item>

      <Form.Item name="description" label="赛事描述">
        <Input.TextArea v-model:value="formState.description" :rows="4" placeholder="请输入赛事描述" />
      </Form.Item>

      <Form.Item name="rules" label="赛事规则">
        <Input.TextArea v-model:value="formState.rules" :rows="4" placeholder="请输入规则说明" />
      </Form.Item>
    </Form>
  </Modal>
</template>

<script setup lang="ts">
  import { reactive, ref, watch } from 'vue';

  import { Col, DatePicker, Form, Input, InputNumber, Modal, Row, Select, message } from 'ant-design-vue';

  import { createTournament } from '@/api/tournament';

  const props = defineProps<{
    open: boolean;
    initialType?: string;
  }>();

  const emit = defineEmits(['update:open', 'success']);

  const confirmLoading = ref(false);
  const formRef = ref();

  const formState = reactive({
    name: '',
    startTime: null as any,
    type: 'STROKE',
    maxParticipants: undefined,
    description: '',
    rules: '',
  });

  const rules: any = {
    name: [{ required: true, message: '请输入赛事名称', trigger: 'blur', type: 'string' }],
    startTime: [{ required: true, message: '请选择开始时间', trigger: 'change', type: 'object' }],
    type: [{ required: true, message: '请选择赛事类型', trigger: 'change', type: 'string' }],
    maxParticipants: [{ required: true, message: '请输入最大参赛人数', trigger: 'blur', type: 'number' }],
  };

  const handleCancel = () => {
    emit('update:open', false);
  };

  // 监听打开状态，重置表单
  watch(
    () => props.open,
    (val) => {
      if (val) {
        formState.name = '';
        formState.startTime = null;
        formState.type = props.initialType || 'STROKE';
        formState.maxParticipants = undefined;
        formState.description = '';
        formState.rules = '';
      }
    }
  );

  const handleOk = () => {
    formRef.value.validate().then(async () => {
      try {
        confirmLoading.value = true;
        const payload = {
          ...formState,
          startTime: formState.startTime.format('YYYY-MM-DD HH:mm:ss'),
        };
        await createTournament(payload);
        message.success('赛事创建成功');
        emit('success');
        emit('update:open', false);
      } catch (err) {
        console.error(err);
      } finally {
        confirmLoading.value = false;
      }
    });
  };
</script>
