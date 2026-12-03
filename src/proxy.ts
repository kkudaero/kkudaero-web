import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import {
  ACCESS_TOKEN_COOKIE_NAME,
  REFRESH_TOKEN_COOKIE_NAME,
  toSessionCookieModels,
} from '@/shared/api/sessionModel';
import type { SessionModel } from '@/shared/api/sessionModel';
import { refreshSession } from '@/shared/api/sessionRefresh';
import {
  NEXT_PATH_PARAM_NAME,
  isGuestOnlyPath,
  isPublicPath,
  toLoginPath,
  toSafeNextPath,
} from '@/shared/lib/routes';

type SessionCheck =
  | { status: 'loggedIn'; refreshedSession: SessionModel | null }
  | { status: 'loggedOut'; hasInvalidRefreshToken: boolean }
  | { status: 'unknown' };

const API_PATH_PREFIX = '/api/';

export async function proxy(request: NextRequest) {
  const sessionCheck = await checkSession(request);

  if (sessionCheck.status === 'loggedIn' && sessionCheck.refreshedSession) {
    const sessionCookies = toSessionCookieModels(sessionCheck.refreshedSession);

    sessionCookies.forEach((cookie) => request.cookies.set(cookie.name, cookie.value));

    const response = createResponse(request, sessionCheck);

    sessionCookies.forEach((cookie) => response.cookies.set(cookie));

    return response;
  }

  if (sessionCheck.status === 'loggedOut' && sessionCheck.hasInvalidRefreshToken) {
    request.cookies.delete(REFRESH_TOKEN_COOKIE_NAME);

    const response = createResponse(request, sessionCheck);

    response.cookies.delete(REFRESH_TOKEN_COOKIE_NAME);

    return response;
  }

  return createResponse(request, sessionCheck);
}

async function checkSession(request: NextRequest): Promise<SessionCheck> {
  if (request.cookies.has(ACCESS_TOKEN_COOKIE_NAME)) {
    return { status: 'loggedIn', refreshedSession: null };
  }

  const refreshToken = request.cookies.get(REFRESH_TOKEN_COOKIE_NAME)?.value;

  if (!refreshToken) {
    return { status: 'loggedOut', hasInvalidRefreshToken: false };
  }

  const result = await refreshSession(refreshToken);

  if (result.status === 'refreshed') {
    return { status: 'loggedIn', refreshedSession: result.session };
  }

  return result.status === 'invalid'
    ? { status: 'loggedOut', hasInvalidRefreshToken: true }
    : { status: 'unknown' };
}

function createResponse(request: NextRequest, sessionCheck: SessionCheck) {
  const { pathname, search, searchParams } = request.nextUrl;

  if (pathname.startsWith(API_PATH_PREFIX)) {
    return NextResponse.next({ request });
  }

  if (sessionCheck.status === 'loggedOut' && !isPublicPath(pathname)) {
    return NextResponse.redirect(new URL(toLoginPath(`${pathname}${search}`), request.url));
  }

  if (sessionCheck.status === 'loggedIn' && isGuestOnlyPath(pathname)) {
    return NextResponse.redirect(
      new URL(toSafeNextPath(searchParams.get(NEXT_PATH_PARAM_NAME)), request.url),
    );
  }

  return NextResponse.next({ request });
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|icons/|images/|favicon.ico).*)'],
};
