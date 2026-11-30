import Link from 'next/link';

import { FEATURE_LIST, SERVICE_DESCRIPTION, SERVICE_NAME } from '@/shared/lib/features';
import { PageHeader } from '@/shared/ui/PageHeader';

export default function HomePage() {
  return (
    <>
      <PageHeader title={SERVICE_NAME} description={SERVICE_DESCRIPTION} />
      <ul className="grid gap-4 md:grid-cols-2">
        {FEATURE_LIST.map((feature) => (
          <li key={feature.path}>
            <Link
              href={feature.path}
              className="flex h-full flex-col gap-1 rounded-[14px] border border-line bg-surface p-[18px] hover:border-brand lg:rounded-2xl lg:p-6"
            >
              <span className="font-bold">{feature.title}</span>
              <span className="text-sm text-content-secondary">{feature.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
