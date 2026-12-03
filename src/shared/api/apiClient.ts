import createClient from 'openapi-fetch';
import type { Middleware } from 'openapi-fetch';

import { toLoginPath } from '@/shared/lib/routes';

import { UNAUTHORIZED_STATUS } from './apiError';
import type { paths } from './schema';

const loginRedirectMiddleware: Middleware = {
  onResponse({ response }) {
    if (response.status === UNAUTHORIZED_STATUS && typeof window !== 'undefined') {
      window.location.assign(toLoginPath(`${window.location.pathname}${window.location.search}`));
    }

    return response;
  },
};

export const apiClient = createClient<paths>();

apiClient.use(loginRedirectMiddleware);
