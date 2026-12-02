import Link from 'next/link';

import { getAccessToken } from '@/shared/api/session';
import { FEATURE_LIST, SERVICE_DESCRIPTION, SERVICE_NAME } from '@/shared/lib/features';
import { LOGIN_PATH, SIGNUP_PATH } from '@/shared/lib/routes';
import { PageHeader } from '@/shared/ui/PageHeader';

import { HomeDashboard } from './HomeDashboard';

export async function HomeScreen() {
  if (await getAccessToken()) {
    return <HomeDashboard />;
  }

  return <HomeIntro />;
}

export function HomeScreenSkeleton() {
  return (
    <div aria-busy className="flex flex-col gap-4">
      <div className="h-9 w-40 animate-pulse rounded bg-subtle" />
      <div className="h-28 animate-pulse rounded-2xl bg-subtle" />
      <div className="h-64 animate-pulse rounded-2xl bg-subtle" />
    </div>
  );
}

function HomeIntro() {
  return (
    <>
      <PageHeader title={SERVICE_NAME} description={SERVICE_DESCRIPTION} />
      <div className="flex gap-2">
        <Link
          href={LOGIN_PATH}
          className="rounded-[10px] bg-brand px-5 py-3 text-[15px] font-bold text-on-brand"
        >
          로그인
        </Link>
        <Link
          href={SIGNUP_PATH}
          className="rounded-[10px] border border-line bg-surface px-5 py-3 text-[15px] font-bold"
        >
          가입하기
        </Link>
      </div>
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
