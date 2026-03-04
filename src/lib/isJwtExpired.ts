import { jwtDecode } from 'jwt-decode';

export function isJwtExpired(token: string) {
  if (typeof window === 'undefined') return false;
  try {
    const decoded = jwtDecode(token);
    if (!decoded.exp) {
      return true;
    }
    const currentTime = Date.now() / 1000;
    return decoded.exp < currentTime;
  } catch (error) {
    return true;
  }
}
