'use server';

import { PATHS } from '@/constants/paths';
import { TOKEN_KEY } from '@/constants/tokenKey';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function logout() {
  (await cookies()).delete(TOKEN_KEY);
  redirect(PATHS.login);
}
