'use client';

import type { FormEvent, ReactNode } from 'react';

import { ErrorMessage } from '@/shared/ui/ErrorMessage';

import { useNotificationsSetting } from '../hooks/useNotificationsSetting';
import { useNotificationsSettingUpdate } from '../hooks/useNotificationsSettingUpdate';
import type { NotificationsSettingModel } from '../model/notificationsModel';

const LAYOUT_CLASS_NAME = 'flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-6';
const MAIN_COLUMN_CLASS_NAME = 'flex min-w-0 flex-col gap-4 lg:flex-1 lg:gap-6';
const SIDE_COLUMN_CLASS_NAME = 'flex flex-col gap-4 lg:w-[360px] lg:shrink-0';

export function NotificationsSetting() {
  const { data, isPending, isError } = useNotificationsSetting();

  if (isPending) {
    return <NotificationsSettingSkeleton />;
  }

  if (isError) {
    return <ErrorMessage message="알림 설정을 불러오지 못했어요. 잠시 뒤 다시 시도해 주세요." />;
  }

  return <SettingForm setting={data} />;
}

type SettingFormProps = {
  setting: NotificationsSettingModel;
};

function SettingForm({ setting }: SettingFormProps) {
  const { mutate, reset, isPending, isError, isSuccess } = useNotificationsSettingUpdate();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    mutate(readSetting(new FormData(event.currentTarget)));
  }

  return (
    <form onSubmit={handleSubmit} onChange={reset}>
      <fieldset disabled={isPending} className={`min-w-0 ${LAYOUT_CLASS_NAME}`}>
        <div className={MAIN_COLUMN_CLASS_NAME}>
          <SettingCard title="알림 채널" note="지금은 꾸대로의 알림 화면에서만 알려 드려요">
            <ComingSoonRow title="카카오 알림톡" description="휴대전화로 바로 받아요" />
            <ComingSoonRow title="이메일" description="가입한 이메일로 받아요" />
            <ComingSoonRow title="앱 푸시" description="iOS 앱 출시 후 쓸 수 있어요" />
          </SettingCard>
          <SettingCard title="알림 받을 상황">
            <SettingRow
              title="통관 보류"
              description="바로 대응해야 해서 꺼 둘 수 없어요"
              badge={<Badge className="bg-danger-weak text-danger">필수</Badge>}
              isChecked
              isDisabled
            />
            <SettingRow
              title="입항"
              description="국내에 도착하면 알려 드려요"
              name="isArrivalEnabled"
              isChecked={setting.isArrivalEnabled}
            />
            <SettingRow
              title="통관 완료 · 반출"
              description="고객에게 출고 안내할 때 좋아요"
              name="isCustomsReleasedEnabled"
              isChecked={setting.isCustomsReleasedEnabled}
            />
            <SettingRow
              title="합산과세 주의"
              description="수취인, 구매처, 구매일이 같은 주문이 더 있을 때"
              name="isCombinedTaxationEnabled"
              isChecked={setting.isCombinedTaxationEnabled}
            />
            <ComingSoonRow title="체크리스트 마감" description="기한이 있는 항목을 알려 드려요" />
          </SettingCard>
        </div>
        <div className={SIDE_COLUMN_CLASS_NAME}>
          <div className="rounded-[14px] border border-line bg-surface px-[18px] py-1 lg:rounded-2xl lg:px-5">
            <ComingSoonRow
              title="방해 금지 시간"
              description="알림톡과 이메일을 받지 않을 시간을 정해요"
            />
          </div>
          {isError && (
            <ErrorMessage message="알림 설정을 저장하지 못했어요. 잠시 뒤 다시 시도해 주세요." />
          )}
          <button
            type="submit"
            className="rounded-[10px] bg-brand px-4 py-[13px] text-[15px] font-bold text-on-brand disabled:opacity-50 lg:text-sm"
          >
            {isPending ? '저장하는 중…' : '저장'}
          </button>
          <p role="status" className="text-center text-sm text-success">
            {isSuccess && '알림 설정을 저장했어요'}
          </p>
        </div>
      </fieldset>
    </form>
  );
}

type SettingCardProps = {
  title: string;
  note?: string;
  children: ReactNode;
};

function SettingCard({ title, note, children }: SettingCardProps) {
  return (
    <section className="rounded-[14px] border border-line bg-surface px-[18px] pt-[18px] pb-1 lg:rounded-2xl lg:px-6 lg:pt-5">
      <h2 className="text-base font-bold lg:text-lg">{title}</h2>
      {note && <p className="pt-1 text-[13px] text-content-secondary">{note}</p>}
      <div className="pt-2">{children}</div>
    </section>
  );
}

type SettingRowProps = {
  title: string;
  description: string;
  badge?: ReactNode;
  name?: keyof NotificationsSettingModel;
  isChecked?: boolean;
  isDisabled?: boolean;
};

function SettingRow({
  title,
  description,
  badge,
  name,
  isChecked = false,
  isDisabled = false,
}: SettingRowProps) {
  return (
    <label className="flex items-center gap-3 border-b border-line py-4 last:border-b-0">
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="flex flex-wrap items-center gap-1.5 text-[15px] font-bold lg:gap-2">
          {title}
          {badge}
        </span>
        <span className="text-xs text-content-tertiary lg:text-[13px]">{description}</span>
      </span>
      <input
        type="checkbox"
        role="switch"
        name={name}
        defaultChecked={isChecked}
        disabled={isDisabled}
        className="relative h-6 w-11 shrink-0 appearance-none rounded-full bg-line transition-colors before:absolute before:top-0.5 before:left-0.5 before:size-5 before:rounded-full before:bg-surface before:transition-transform checked:bg-brand checked:before:translate-x-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand enabled:cursor-pointer disabled:opacity-50"
      />
    </label>
  );
}

type ComingSoonRowProps = {
  title: string;
  description: string;
};

function ComingSoonRow({ title, description }: ComingSoonRowProps) {
  return (
    <SettingRow
      title={title}
      description={description}
      badge={<Badge className="bg-subtle text-content-secondary">준비 중</Badge>}
      isDisabled
    />
  );
}

type BadgeProps = {
  className: string;
  children: ReactNode;
};

function Badge({ className, children }: BadgeProps) {
  return (
    <span className={`rounded-full px-2 py-[3px] text-xs font-medium ${className}`}>
      {children}
    </span>
  );
}

function NotificationsSettingSkeleton() {
  return (
    <div aria-busy className={LAYOUT_CLASS_NAME}>
      <div className={MAIN_COLUMN_CLASS_NAME}>
        <div className="h-[290px] animate-pulse rounded-2xl bg-subtle" />
        <div className="h-[420px] animate-pulse rounded-2xl bg-subtle" />
      </div>
      <div className={SIDE_COLUMN_CLASS_NAME}>
        <div className="h-[80px] animate-pulse rounded-2xl bg-subtle" />
      </div>
    </div>
  );
}

function readSetting(formData: FormData): NotificationsSettingModel {
  return {
    isArrivalEnabled: formData.has('isArrivalEnabled'),
    isCustomsReleasedEnabled: formData.has('isCustomsReleasedEnabled'),
    isCombinedTaxationEnabled: formData.has('isCombinedTaxationEnabled'),
  };
}
