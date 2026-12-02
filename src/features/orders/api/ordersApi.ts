import { apiClient } from '@/shared/api/apiClient';
import { toApiError } from '@/shared/api/apiError';
import type { components } from '@/shared/api/schema';

type OrderRequest = components['schemas']['OrderRequest'];
type OrderStatus = components['schemas']['OrderStatusRequest']['status'];

export async function fetchOrders(status: OrderStatus | null, page: number) {
  const { data, error, response } = await apiClient.GET('/api/v1/orders', {
    params: { query: { status: status ?? undefined, page } },
  });

  if (!data) {
    throw toApiError(response.status, error);
  }

  return data.data;
}

export async function fetchOrder(orderID: number) {
  const { data, error, response } = await apiClient.GET('/api/v1/orders/{orderId}', {
    params: { path: { orderId: orderID } },
  });

  if (!data) {
    throw toApiError(response.status, error);
  }

  return data.data;
}

export async function createOrder(request: OrderRequest) {
  const { data, error, response } = await apiClient.POST('/api/v1/orders', { body: request });

  if (!data) {
    throw toApiError(response.status, error);
  }

  return data.data;
}

export async function updateOrder(orderID: number, request: OrderRequest) {
  const { data, error, response } = await apiClient.PUT('/api/v1/orders/{orderId}', {
    params: { path: { orderId: orderID } },
    body: request,
  });

  if (!data) {
    throw toApiError(response.status, error);
  }

  return data.data;
}

export async function updateOrderStatus(orderID: number, status: OrderStatus) {
  const { data, error, response } = await apiClient.PATCH('/api/v1/orders/{orderId}/status', {
    params: { path: { orderId: orderID } },
    body: { status },
  });

  if (!data) {
    throw toApiError(response.status, error);
  }

  return data.data;
}

export async function deleteOrder(orderID: number) {
  const { data, error, response } = await apiClient.DELETE('/api/v1/orders/{orderId}', {
    params: { path: { orderId: orderID } },
  });

  if (!data) {
    throw toApiError(response.status, error);
  }
}
