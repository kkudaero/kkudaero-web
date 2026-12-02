import { Suspense } from 'react';

import { HomeScreen, HomeScreenSkeleton } from '@/features/home/components/HomeScreen';

export default function HomePage() {
  return (
    <Suspense fallback={<HomeScreenSkeleton />}>
      <HomeScreen />
    </Suspense>
  );
}
