'use client';

import Image from 'next/image';
import Link from 'next/link';

import { NOTIFICATION_SETTINGS_PATH, toOrderPath } from '@/shared/lib/routes';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';
import { PageHeader } from '@/shared/ui/PageHeader';

import { useNotificationsList } from '../hooks/useNotificationsList';
import { useNotificationsRead } from '../hooks/useNotificationsRead';
import { useNotificationsReadAll } from '../hooks/useNotificationsReadAll';
import type { NotificationsItemModel } from '../model/notificationsModel';

const TITLE = '알림';
const ICON_SIZE = 20;
const SKELETON_ROW_COUNT = 3;
const HEADER_ACTION_CLASS_NAME =
  'text-content-secondary lg:border-line lg:bg-surface lg:text-content-primary text-sm font-medium disabled:opacity-40 lg:rounded-[10px] lg:border lg:px-4 lg:py-2.5 lg:font-bold';
const ACTION_CLASS_NAME = 'text-brand self-start text-[13px] font-bold disabled:opacity-50';

export function NotificationsList() {
  const { data, isPending, isError, hasNextPage, isFetchingNextPage, fetchNextPage } =
    useNotificationsList();
  const read = useNotificationsRead();
  const readAll = useNotificationsReadAll();

  return (
    <>
      <div className="flex items-end justify-between gap-3">
        <PageHeader title={TITLE} description={toDescription(data?.unreadCount)} />
        <div className="flex shrink-0 gap-3 lg:gap-2">
          <Link href={NOTIFICATION_SETTINGS_PATH} className={HEADER_ACTION_CLASS_NAME}>
            알림 설정
          </Link>
          <button
            type="button"
            disabled={!data || data.unreadCount === 0 || readAll.isPending}
            onClick={() => readAll.mutate()}
            className={HEADER_ACTION_CLASS_NAME}
          >
            모두 읽음
          </button>
        </div>
      </div>
      <div className="flex flex-col gap-4 lg:max-w-[792px] lg:gap-5">
        {isPending && <NotificationsSkeleton />}
        {isError && (
          <ErrorMessage message="알림을 불러오지 못했어요. 잠시 뒤 다시 시도해 주세요." />
        )}
        {(read.isError || readAll.isError) && (
          <ErrorMessage message="읽음으로 표시하지 못했어요. 잠시 뒤 다시 시도해 주세요." />
        )}
        {data && data.groups.length === 0 && (
          <p className="rounded-[14px] border border-line bg-surface p-[18px] text-sm leading-normal text-content-secondary lg:rounded-2xl lg:p-6">
            아직 알림이 없어요. 주문의 통관 상태가 바뀌면 여기에 알려 드려요.
          </p>
        )}
        {data?.groups.map((group) => (
          <section key={group.label} className="flex flex-col gap-2">
            <h2 className="text-[13px] font-bold text-content-tertiary">{group.label}</h2>
            <ul className="rounded-[14px] border border-line bg-surface px-[17px] py-1 lg:rounded-2xl lg:px-5">
              {group.notifications.map((notification) => (
                <NotificationsItem
                  key={notification.id}
                  notification={notification}
                  isDisabled={read.isPending}
                  onRead={() => read.mutate(notification.id)}
                />
              ))}
            </ul>
          </section>
        ))}
        {hasNextPage && (
          <button
            type="button"
            disabled={isFetchingNextPage}
            onClick={() => fetchNextPage()}
            className="self-center rounded-[10px] border border-line bg-surface px-5 py-2.5 text-sm font-bold disabled:opacity-50"
          >
            {isFetchingNextPage ? '불러오는 중…' : '이전 알림 더 보기'}
          </button>
        )}
      </div>
    </>
  );
}

type NotificationsItemProps = {
  notification: NotificationsItemModel;
  isDisabled: boolean;
  onRead: () => void;
};

function NotificationsItem({ notification, isDisabled, onRead }: NotificationsItemProps) {
  return (
    <li className="flex items-start gap-3 border-b border-line py-4 last:border-b-0 lg:gap-3.5">
      <span
        className={`flex size-9 shrink-0 items-center justify-center rounded-[10px] lg:size-10 ${
          notification.isCombinedTaxation ? 'bg-warning-weak' : 'bg-info-weak'
        }`}
      >
        <Image
          src={
            notification.isCombinedTaxation
              ? '/icons/calculator-warning.svg'
              : '/icons/truck-info.svg'
          }
          alt=""
          width={ICON_SIZE}
          height={ICON_SIZE}
        />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
        <p
          className={`text-[15px] leading-[1.4] wrap-break-word ${
            notification.isRead ? 'font-medium text-content-secondary' : 'font-bold'
          }`}
        >
          {notification.message}
        </p>
        {notification.orderID !== null && (
          <Link
            href={toOrderPath(notification.orderID)}
            onClick={notification.isRead ? undefined : onRead}
            className={ACTION_CLASS_NAME}
          >
            주문 보기 →
          </Link>
        )}
        {notification.orderID === null && !notification.isRead && (
          <button
            type="button"
            disabled={isDisabled}
            onClick={onRead}
            className={ACTION_CLASS_NAME}
          >
            읽음으로 표시
          </button>
        )}
      </div>
      <div className="flex shrink-0 flex-col items-end gap-2">
        <span className="text-xs leading-[1.4] text-content-tertiary">
          {notification.timeLabel}
        </span>
        {!notification.isRead && (
          <span className="size-2 rounded-full bg-brand">
            <span className="sr-only">읽지 않음</span>
          </span>
        )}
      </div>
    </li>
  );
}

function NotificationsSkeleton() {
  return (
    <div aria-busy className="flex flex-col gap-2">
      <div className="h-[18px] w-10 animate-pulse rounded bg-subtle" />
      <div className="flex flex-col gap-3 rounded-[14px] border border-line bg-surface p-[18px] lg:rounded-2xl lg:p-5">
        {Array.from({ length: SKELETON_ROW_COUNT }, (_, index) => (
          <div key={index} className="h-10 animate-pulse rounded-[10px] bg-subtle" />
        ))}
      </div>
    </div>
  );
}

function toDescription(unreadCount: number | undefined) {
  if (unreadCount === undefined) {
    return '주문의 통관 상태가 바뀌면 알려 드려요';
  }

  return unreadCount > 0 ? `읽지 않은 알림 ${unreadCount}개` : '모든 알림을 읽었어요';
}
