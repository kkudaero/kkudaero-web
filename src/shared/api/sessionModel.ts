import type { components } from './schema';

type TokenResponse = components['schemas']['TokenResponse'];

const ACCESS_TOKEN_EXPIRY_MARGIN_MS = 30_000;

export const ACCESS_TOKEN_COOKIE_NAME = 'kkudaero_access_token';
export const REFRESH_TOKEN_COOKIE_NAME = 'kkudaero_refresh_token';

export type SessionModel = {
  accessToken: string;
  accessTokenExpiresAt: Date;
  refreshToken: string;
  refreshTokenExpiresAt: Date;
};

export type SessionCookieModel = {
  name: string;
  value: string;
  httpOnly: true;
  secure: boolean;
  sameSite: 'lax';
  path: '/';
  expires: Date;
};

export function toSessionModel(response: TokenResponse | undefined): SessionModel {
  if (
    !response?.accessToken ||
    !response.expiresAt ||
    !response.refreshToken ||
    !response.refreshTokenExpiresAt
  ) {
    throw new Error('토큰 응답에 토큰 또는 만료 시각이 없습니다.');
  }

  return {
    accessToken: response.accessToken,
    accessTokenExpiresAt: new Date(response.expiresAt),
    refreshToken: response.refreshToken,
    refreshTokenExpiresAt: new Date(response.refreshTokenExpiresAt),
  };
}

export function toSessionCookieModels(session: SessionModel): SessionCookieModel[] {
  return [
    toSessionCookieModel(
      ACCESS_TOKEN_COOKIE_NAME,
      session.accessToken,
      new Date(session.accessTokenExpiresAt.getTime() - ACCESS_TOKEN_EXPIRY_MARGIN_MS),
    ),
    toSessionCookieModel(
      REFRESH_TOKEN_COOKIE_NAME,
      session.refreshToken,
      session.refreshTokenExpiresAt,
    ),
  ];
}

function toSessionCookieModel(name: string, value: string, expires: Date): SessionCookieModel {
  return {
    name,
    value,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    expires,
  };
}
