import { TOKEN_KEY } from '@/constants/tokenKey';
import Cookies from 'js-cookie';

export const setAuthToken = (token: string) =>
  Cookies.set(TOKEN_KEY, token, {
    path: '/',
    secure: true,
    sameSite: 'Lax',
  });

export const getAuthToken = () => Cookies.get(TOKEN_KEY) || '';

export const removeAuthToken = () => Cookies.remove(TOKEN_KEY);
