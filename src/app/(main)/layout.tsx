import { Suspense } from 'react';

import { SellerHeaderMenu } from '@/features/seller/components/SellerHeaderMenu';
import { AppShell } from '@/shared/ui/AppShell';

export default function MainLayout({ children }: LayoutProps<'/'>) {
  return (
    <AppShell
      account={
        <Suspense fallback={<SellerHeaderMenuSkeleton />}>
          <SellerHeaderMenu />
        </Suspense>
      }
    >
      {children}
    </AppShell>
  );
}

function SellerHeaderMenuSkeleton() {
  return <div aria-hidden className="h-5 w-16 animate-pulse rounded bg-subtle" />;
}
