/* eslint-disable no-console */
// middleware.ts
import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { API_ENDPOINTS } from './constants/apiEndpoints';
import { BASE_URL } from './constants/baseUrl';
import { PATHS } from './constants/paths';
import { TOKEN_KEY } from './constants/tokenKey';

const protectedRoutes = [
  // '/',
  // PATHS.HOME,
  PATHS.dashboard,
  PATHS.editProfile,
  PATHS.bonuses.index,
  PATHS.activities,
  PATHS.SELL,
  PATHS.vip,
  PATHS.SETTINGS,
];

const authRoutes = [PATHS.login, PATHS.createAccount];

export async function middleware(request: NextRequest) {
  const token = request.cookies.get(TOKEN_KEY)?.value;
  const { nextUrl } = request;

  if (nextUrl.pathname === '/') {
    const redirectPath = token ? PATHS.dashboard : PATHS.login;
    return NextResponse.redirect(new URL(redirectPath, nextUrl));
  }

  if (token && authRoutes.some((route) => nextUrl.pathname.startsWith(route))) {
    return NextResponse.redirect(new URL(PATHS.dashboard, nextUrl));
  }

  if (protectedRoutes.some((route) => nextUrl.pathname.startsWith(route))) {
    if (!token) {
      return NextResponse.redirect(new URL(PATHS.login, nextUrl));
    }

    try {
      const res = await fetch(`${BASE_URL}/${API_ENDPOINTS.getUser}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        const error = await res.json();
        if (process.env.NODE_ENV === 'development') console.log('userError', error);
        return NextResponse.redirect(new URL(PATHS.login, nextUrl));
      }
    } catch (error) {
      if (process.env.NODE_ENV === 'development') console.log('fetchError', error);
      return NextResponse.redirect(new URL(PATHS.login, nextUrl));
    }
  }

  // if (nextUrl.pathname === '/') {
  //   return NextResponse.redirect(new URL(PATHS.dashboard, nextUrl));
  // }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/',
    '/dashboard/:path*',
    '/home',
    '/sell',
    '/activities/:path*',
    '/bonuses/:path*',
    '/account/:path*',
    '/settings/:path*',
    '/vip/:path*',
    '/login',
    '/create-account',
  ],
};
