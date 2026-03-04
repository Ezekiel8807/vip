import { TOKEN_KEY } from '@/constants/tokenKey';
import axios from 'axios';
import Cookies from 'js-cookie';

const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL;
const axiosClient = axios.create({ baseURL });

axiosClient.interceptors.request.use(
  (config) => {
    const token = Cookies.get(TOKEN_KEY);
    const newConfig = config;
    if (token) newConfig.headers.Authorization = `Bearer ${token}`;
    return newConfig;
  },

  (error) => {
    Promise.reject(error);
  }
);

export { axiosClient };
