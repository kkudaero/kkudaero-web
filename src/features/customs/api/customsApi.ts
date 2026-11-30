import { apiClient } from '@/shared/api/apiClient';
import { toApiError } from '@/shared/api/apiError';

const ORDER_PAGE_SIZE = 100;

export async function fetchCustomsOrders() {
  const { data, error, response } = await apiClient.GET('/api/v1/orders', {
    params: { query: { size: ORDER_PAGE_SIZE } },
  });

  if (!data) {
    throw toApiError(response.status, error);
  }

  return data.data;
}

export async function fetchCustomsStatus(orderID: number) {
  const { data, error, response } = await apiClient.GET('/api/v1/orders/{orderId}/customs-status', {
    params: { path: { orderId: orderID } },
  });

  if (!data) {
    throw toApiError(response.status, error);
  }

  return data.data;
}
