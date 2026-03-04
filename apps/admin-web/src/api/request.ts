import { createRequest } from '@golfflow/utils';
import { message } from 'ant-design-vue';

const request = createRequest({
  baseURL: 'http://localhost:3000',
  getToken: () => localStorage.getItem('adminToken'),
  on401: () => {
    localStorage.removeItem('adminToken');
    if (window.location.pathname !== '/login') {
      window.location.href = '/login';
    }
  },
  onError: (msg) => {
    message.error(msg);
  },
});

export default request;
