import axios, { AxiosInstance, AxiosResponse } from 'axios';

export interface RequestOptions {
  baseURL?: string;
  timeout?: number;
  getToken?: () => string | null;
  on401?: () => void;
  onError?: (msg: string) => void;
}

/**
 * 创建 Axios 请求实例工厂函数
 * @param options
 */
export function createRequest(options: RequestOptions): AxiosInstance {
  const instance = axios.create({
    baseURL: options.baseURL || 'http://localhost:3000',
    timeout: options.timeout || 10000,
  });

  // 请求拦截器
  instance.interceptors.request.use(
    (config) => {
      if (options.getToken) {
        const token = options.getToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  // 响应拦截器
  instance.interceptors.response.use(
    (response: AxiosResponse) => {
      return response.data;
    },
    (error) => {
      const { response } = error;
      let errorMsg = '系统繁忙';

      if (response) {
        errorMsg = response.data?.message || errorMsg;

        // 鉴权失效处理
        if (response.status === 401 && options.on401) {
          options.on401();
        }
      } else if (error.code === 'ECONNABORTED') {
        errorMsg = '请求超时，请检查网络或后端服务';
      } else {
        errorMsg = '网络错误';
      }

      if (options.onError) {
        options.onError(errorMsg);
      }

      return Promise.reject(error);
    }
  );

  return instance;
}
