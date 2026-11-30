import type { Metadata } from 'next';

import { CustomsStatus } from '@/features/customs/components/CustomsStatus';
import { FEATURES } from '@/shared/lib/features';
import { PageHeader } from '@/shared/ui/PageHeader';

const FEATURE = FEATURES.customs;

export const metadata: Metadata = {
  title: FEATURE.title,
};

export default function CustomsPage() {
  return (
    <CustomsStatus
      header={<PageHeader title={FEATURE.title} description={FEATURE.description} />}
    />
  );
}
