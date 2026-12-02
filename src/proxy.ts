import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import {
  ACCESS_TOKEN_COOKIE_NAME,
  REFRESH_TOKEN_COOKIE_NAME,
  toSessionCookieModels,
} from '@/shared/api/sessionModel';
import { refreshSession } from '@/shared/api/sessionRefresh';

export async function proxy(request: NextRequest) {
  const refreshToken = request.cookies.get(REFRESH_TOKEN_COOKIE_NAME)?.value;

  if (!refreshToken || request.cookies.has(ACCESS_TOKEN_COOKIE_NAME)) {
    return NextResponse.next();
  }

  const result = await refreshSession(refreshToken);

  if (result.status === 'failed') {
    return NextResponse.next();
  }

  if (result.status === 'invalid') {
    request.cookies.delete(REFRESH_TOKEN_COOKIE_NAME);

    const response = NextResponse.next({ request });

    response.cookies.delete(REFRESH_TOKEN_COOKIE_NAME);

    return response;
  }

  const sessionCookies = toSessionCookieModels(result.session);

  sessionCookies.forEach((cookie) => request.cookies.set(cookie.name, cookie.value));

  const response = NextResponse.next({ request });

  sessionCookies.forEach((cookie) => response.cookies.set(cookie));

  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|icons/|images/|favicon.ico).*)'],
};
