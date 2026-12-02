import 'server-only';

import { cookies } from 'next/headers';

import {
  ACCESS_TOKEN_COOKIE_NAME,
  REFRESH_TOKEN_COOKIE_NAME,
  toSessionCookieModels,
} from './sessionModel';
import type { SessionModel } from './sessionModel';

export async function getAccessToken() {
  const cookieStore = await cookies();

  return cookieStore.get(ACCESS_TOKEN_COOKIE_NAME)?.value ?? null;
}

export async function getRefreshToken() {
  const cookieStore = await cookies();

  return cookieStore.get(REFRESH_TOKEN_COOKIE_NAME)?.value ?? null;
}

export async function saveSession(session: SessionModel) {
  const cookieStore = await cookies();

  toSessionCookieModels(session).forEach((cookie) => cookieStore.set(cookie));
}

export async function deleteAccessToken() {
  const cookieStore = await cookies();

  cookieStore.delete(ACCESS_TOKEN_COOKIE_NAME);
}

export async function deleteSession() {
  const cookieStore = await cookies();

  cookieStore.delete(ACCESS_TOKEN_COOKIE_NAME);
  cookieStore.delete(REFRESH_TOKEN_COOKIE_NAME);
}
