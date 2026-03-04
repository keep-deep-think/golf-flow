<template>
  <div class="settings-container">
    <Card title="系统配置" :bordered="false">
      <Form :model="formState" layout="vertical" @finish="onSave">
        <Row :gutter="32">
          <Col :span="12">
            <h4 class="section-title">基础设置</h4>
            <FormItem label="系统名称">
              <Input v-model:value="formState.systemName" />
            </FormItem>
            <FormItem label="管理员邮箱">
              <Input v-model:value="formState.adminEmail" />
            </FormItem>
          </Col>
          <Col :span="12">
            <h4 class="section-title">费率设置</h4>
            <FormItem label="平台服务费率 (%)">
              <InputNumber v-model:value="formState.serviceRate" style="width: 100%" :min="0" :max="100" />
            </FormItem>
            <FormItem label="提现手续费 (元/笔)">
              <InputNumber v-model:value="formState.withdrawFee" style="width: 100%" :min="0" />
            </FormItem>
          </Col>
        </Row>

        <Divider />

        <h4 class="section-title">运营规则</h4>
        <Row :gutter="32">
          <Col :span="12">
            <FormItem label="开启新用户注册审核" help="开启后，新注册的 C 端用户需要人工审核才能使用">
              <Switch v-model:checked="formState.auditNewUser" />
            </FormItem>
            <FormItem label="开启 B 端商户自动入驻" help="关闭后，所有 B 端入驻申请必须经过管理员人工审核">
              <Switch v-model:checked="formState.autoAuditMerchant" />
            </FormItem>
          </Col>
          <Col :span="12">
            <FormItem label="维护模式" help="开启后，除管理员外所有用户无法访问系统">
              <Switch v-model:checked="formState.maintenanceMode" danger />
            </FormItem>
          </Col>
        </Row>

        <Divider />

        <FormItem>
          <Space>
            <Button type="primary" html-type="submit">保存所有更改</Button>
            <Button>重置</Button>
          </Space>
        </FormItem>
      </Form>
    </Card>
  </div>
</template>

<script setup lang="ts">
  import { reactive } from 'vue';

  import { Button, Card, Col, Divider, Form, FormItem, Input, InputNumber, Row, Space, Switch, message } from 'ant-design-vue';

  const formState = reactive({
    systemName: 'GolfFlow 管理后台',
    adminEmail: 'admin@golfflow.com',
    serviceRate: 3.5,
    withdrawFee: 2.0,
    auditNewUser: false,
    autoAuditMerchant: false,
    maintenanceMode: false,
  });

  const onSave = () => {
    message.success('设置已保存');
  };
</script>

<style scoped>
  .section-title {
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 16px;
    color: #262626;
  }
</style>
