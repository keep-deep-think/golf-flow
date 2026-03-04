import request from './request';

// 商户入驻申请
export const applyMerchant = (data: {
  name: string;
  type: string;
  phone: string;
  code: string;
  licenseUrl: string;
  licenseCode: string;
  address?: string;
  legalPerson?: string;
  contactPerson?: string;
}) => {
  return request.post('/merchant/apply', data);
};

// 获取商户申请状态
export const getMerchantStatus = () => {
  return request.get('/merchant/status');
};

// 获取商户详情
export const getMerchantProfile = () => {
  return request.get('/merchant/profile');
};

// 更新商户信息（支持重新提交审核）
export const updateMerchantProfile = (data: { licenseUrl?: string; licenseCode?: string; address?: string; resubmit?: boolean }) => {
  return request.put('/merchant/profile', data);
};

// 获取商户重填信息（无需登录）
export const getMerchantResubmitInfo = (id: number) => {
  return request.get(`/merchant/${id}/resubmit-info`);
};
