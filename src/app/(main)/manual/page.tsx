import type { Metadata } from 'next';

import { ManualGuide } from '@/features/manual/components/ManualGuide';
import { FEATURES } from '@/shared/lib/features';
import { PageHeader } from '@/shared/ui/PageHeader';

const FEATURE = FEATURES.manual;

export const metadata: Metadata = {
  title: FEATURE.title,
};

export default function ManualPage() {
  return (
    <>
      <PageHeader title={FEATURE.title} description={FEATURE.description} />
      <ManualGuide />
    </>
  );
}
