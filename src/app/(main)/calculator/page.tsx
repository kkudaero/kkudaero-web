import type { Metadata } from 'next';

import { CalculatorDutyEstimate } from '@/features/calculator/components/CalculatorDutyEstimate';
import { FEATURES } from '@/shared/lib/features';
import { PageHeader } from '@/shared/ui/PageHeader';

const FEATURE = FEATURES.calculator;

export const metadata: Metadata = {
  title: FEATURE.title,
};

export default function CalculatorPage() {
  return (
    <>
      <PageHeader title={FEATURE.title} description={FEATURE.description} />
      <CalculatorDutyEstimate />
    </>
  );
}
