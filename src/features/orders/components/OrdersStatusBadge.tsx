import { ORDER_STATUSES } from '../model/ordersModel';
import type { OrderStatusModel, OrderStatusToneModel } from '../model/ordersModel';

const TONE_CLASS_NAMES: Record<OrderStatusToneModel, string> = {
  success: 'bg-success-weak text-success',
  warning: 'bg-warning-weak text-warning',
  danger: 'bg-danger-weak text-danger',
  info: 'bg-info-weak text-info',
  neutral: 'bg-subtle text-content-secondary',
};

type OrdersStatusBadgeProps = {
  status: OrderStatusModel;
};

export function OrdersStatusBadge({ status }: OrdersStatusBadgeProps) {
  const { label, tone } = ORDER_STATUSES[status];

  return (
    <span
      className={`${TONE_CLASS_NAMES[tone]} shrink-0 rounded-full px-2 py-[3px] text-xs font-medium whitespace-nowrap lg:px-2.5 lg:font-bold`}
    >
      {label}
    </span>
  );
}
