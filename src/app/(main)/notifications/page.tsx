import type { Metadata } from 'next';

import { NotificationsList } from '@/features/notifications/components/NotificationsList';

export const metadata: Metadata = {
  title: '알림',
};

export default function NotificationsPage() {
  return <NotificationsList />;
}
