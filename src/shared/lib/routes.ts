export const HOME_PATH = '/';
export const LOGIN_PATH = '/login';
export const SIGNUP_PATH = '/signup';
export const ORDERS_PATH = '/orders';
export const ORDER_NEW_PATH = `${ORDERS_PATH}/new`;
export const WITHDRAWAL_PATH = '/account/withdrawal';
export const WITHDRAWAL_COMPLETE_PATH = `${WITHDRAWAL_PATH}/complete`;

export function toOrderPath(orderID: number) {
  return `${ORDERS_PATH}/${orderID}`;
}

export function toOrderEditPath(orderID: number) {
  return `${toOrderPath(orderID)}/edit`;
}
