import 'server-only';

import { toApiError } from '@/shared/api/apiError';
import type { components } from '@/shared/api/schema';
import {
  createAnonymousServerApiClient,
  createServerApiClient,
} from '@/shared/api/serverApiClient';

type SignUpRequest = components['schemas']['SignUpRequest'];
type LoginRequest = components['schemas']['LoginRequest'];
type PasswordChangeRequest = components['schemas']['PasswordChangeRequest'];
type SellerProfileRequest = components['schemas']['SellerProfileRequest'];
type SellerBusinessRequest = Required<components['schemas']['SellerBusinessRequest']>;

const ORDER_PAGE_SIZE = 100;

export async function createSeller(request: SignUpRequest) {
  const serverApiClient = await createServerApiClient();
  const { data, error, response } = await serverApiClient.POST('/api/v1/sellers', {
    body: request,
  });

  if (!data) {
    throw toApiError(response.status, error);
  }

  return data.data;
}

export async function postSellerLogin(request: LoginRequest) {
  const serverApiClient = await createServerApiClient();
  const { data, error, response } = await serverApiClient.POST('/api/v1/sellers/login', {
    body: request,
  });

  if (!data) {
    throw toApiError(response.status, error);
  }

  return data.data;
}

export async function postSellerLogout(refreshToken: string) {
  const serverApiClient = await createAnonymousServerApiClient();
  const { data, error, response } = await serverApiClient.POST('/api/v1/sellers/logout', {
    body: { refreshToken },
  });

  if (!data) {
    throw toApiError(response.status, error);
  }
}

export async function fetchSellerMe() {
  const serverApiClient = await createServerApiClient();
  const { data, error, response } = await serverApiClient.GET('/api/v1/sellers/me');

  if (!data) {
    throw toApiError(response.status, error);
  }

  return data.data;
}

export async function updateSellerProfile(request: SellerProfileRequest) {
  const serverApiClient = await createServerApiClient();
  const { data, error, response } = await serverApiClient.PATCH('/api/v1/sellers/me/profile', {
    body: request,
  });

  if (!data) {
    throw toApiError(response.status, error);
  }
}

export async function updateSellerBusiness(request: SellerBusinessRequest) {
  const serverApiClient = await createServerApiClient();
  const { data, error, response } = await serverApiClient.PUT('/api/v1/sellers/me/business', {
    body: request,
  });

  if (!data) {
    throw toApiError(response.status, error);
  }
}

export async function updateSellerPassword(request: PasswordChangeRequest) {
  const serverApiClient = await createServerApiClient();
  const { data, error, response } = await serverApiClient.PATCH('/api/v1/sellers/me/password', {
    body: request,
  });

  if (!data) {
    throw toApiError(response.status, error);
  }

  return data.data;
}

export async function postSellerWithdrawal(password: string) {
  const serverApiClient = await createServerApiClient();
  const { data, error, response } = await serverApiClient.POST('/api/v1/sellers/me/withdrawal', {
    body: { password },
  });

  if (!data) {
    throw toApiError(response.status, error);
  }
}

export async function fetchSellerOrders() {
  const serverApiClient = await createServerApiClient();
  const { data, error, response } = await serverApiClient.GET('/api/v1/orders', {
    params: { query: { size: ORDER_PAGE_SIZE } },
  });

  if (!data) {
    throw toApiError(response.status, error);
  }

  return data.data;
}
