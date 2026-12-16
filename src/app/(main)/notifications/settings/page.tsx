import type { Metadata } from 'next';

import { NotificationsSetting } from '@/features/notifications/components/NotificationsSetting';
import { PageHeader } from '@/shared/ui/PageHeader';

const TITLE = '알림 설정';

export const metadata: Metadata = {
  title: TITLE,
};

export default function NotificationSettingsPage() {
  return (
    <>
      <PageHeader title={TITLE} description="어떤 상황에서 알려 드릴지 정해요" />
      <NotificationsSetting />
    </>
  );
}
