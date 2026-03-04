import { cookies, type UnsafeUnwrappedCookies } from 'next/headers';

export function fetchWithAuthorization(
  input: string | URL | globalThis.Request,
  init?: RequestInit
) {
  const cookieStore = cookies() as unknown as UnsafeUnwrappedCookies;
  const token = cookieStore.get('token')?.value;
  const headers = { ...(init?.headers || {}), Authorization: `Bearer ${token}` };
  return fetch(input, { ...init, headers: { ...headers } });
}
