import 'server-only';

import createClient from 'openapi-fetch';

import { getApiBaseURL } from './apiBaseURL';
import { UNAUTHORIZED_STATUS } from './apiError';
import type { paths } from './schema';
import { toSessionModel } from './sessionModel';
import type { SessionModel } from './sessionModel';

const REFRESH_RESULT_REUSE_MS = 10_000;

export type SessionRefreshResult =
  { status: 'refreshed'; session: SessionModel } | { status: 'invalid' } | { status: 'failed' };

const refreshResults = new Map<string, Promise<SessionRefreshResult>>();

export function refreshSession(refreshToken: string) {
  const pendingResult = refreshResults.get(refreshToken);

  if (pendingResult) {
    return pendingResult;
  }

  const result = requestSessionRefresh(refreshToken);

  refreshResults.set(refreshToken, result);
  void result.then(() => {
    setTimeout(() => refreshResults.delete(refreshToken), REFRESH_RESULT_REUSE_MS).unref();
  });

  return result;
}

async function requestSessionRefresh(refreshToken: string): Promise<SessionRefreshResult> {
  try {
    const { data, response } = await createClient<paths>({ baseUrl: getApiBaseURL() }).POST(
      '/api/v1/sellers/token',
      { body: { refreshToken }, cache: 'no-store' },
    );

    if (data) {
      return { status: 'refreshed', session: toSessionModel(data.data) };
    }

    return { status: response.status === UNAUTHORIZED_STATUS ? 'invalid' : 'failed' };
  } catch {
    return { status: 'failed' };
  }
}
