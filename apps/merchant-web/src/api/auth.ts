import request from './request';

// 发送短信验证码
export const sendSmsCode = (phone: string) => {
  return request.post('/auth/send-code', { phone });
};

// 认证登录
export const login = (data: { type: 'sms' | 'password'; account: string; code?: string; password?: string }) => {
  return request.post('/auth/login', data);
};

// 修改密码
export const changePassword = (data: { oldPass: string; newPass: string }) => {
  return request.post('/auth/change-password', data);
};
