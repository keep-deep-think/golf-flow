import request from './request';

export const fetchAllMerchants = (params?: { status?: string; keyword?: string }) => {
  return request.get('/merchant/all', { params });
};

export const auditMerchant = (id: number, status: string, rejectReason?: string) => {
  return request.post(`/merchant/${id}/audit`, { status, rejectReason });
};

export const deleteMerchant = (id: number) => {
  return request.delete(`/merchant/${id}`);
};
