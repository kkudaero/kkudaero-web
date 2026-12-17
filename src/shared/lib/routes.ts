export const HOME_PATH = '/';
export const LOGIN_PATH = '/login';
export const SIGNUP_PATH = '/signup';
export const ORDERS_PATH = '/orders';
export const ORDER_NEW_PATH = `${ORDERS_PATH}/new`;
export const NOTIFICATIONS_PATH = '/notifications';
export const NOTIFICATION_SETTINGS_PATH = `${NOTIFICATIONS_PATH}/settings`;
export const ACCOUNT_PATH = '/account';
export const PASSWORD_CHANGE_PATH = `${ACCOUNT_PATH}/password`;
export const WITHDRAWAL_PATH = `${ACCOUNT_PATH}/withdrawal`;
export const WITHDRAWAL_COMPLETE_PATH = `${WITHDRAWAL_PATH}/complete`;
export const NEXT_PATH_PARAM_NAME = 'next';

const PUBLIC_PATHS = [HOME_PATH, LOGIN_PATH, SIGNUP_PATH, WITHDRAWAL_COMPLETE_PATH];
const GUEST_ONLY_PATHS = [LOGIN_PATH, SIGNUP_PATH];
const SAFE_NEXT_PATH_PATTERN = /^\/(?!\/)[^\\]*$/;

export function toOrderPath(orderID: number) {
  return `${ORDERS_PATH}/${orderID}`;
}

export function toOrderEditPath(orderID: number) {
  return `${toOrderPath(orderID)}/edit`;
}

export function isPublicPath(pathname: string) {
  return PUBLIC_PATHS.includes(pathname);
}

export function isGuestOnlyPath(pathname: string) {
  return GUEST_ONLY_PATHS.includes(pathname);
}

export function toLoginPath(nextPath: string) {
  return `${LOGIN_PATH}?${new URLSearchParams({ [NEXT_PATH_PARAM_NAME]: nextPath })}`;
}

export function toSafeNextPath(nextPath: string | null) {
  return nextPath && SAFE_NEXT_PATH_PATTERN.test(nextPath) ? nextPath : HOME_PATH;
}
