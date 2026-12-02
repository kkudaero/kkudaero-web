'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Suspense, useState } from 'react';
import type { ReactNode } from 'react';

import { NAVIGATION_ITEMS, SERVICE_NAME } from '@/shared/lib/features';
import { HOME_PATH } from '@/shared/lib/routes';

type AppShellProps = {
  account: ReactNode;
  children: ReactNode;
};

const LOGO_SIZE = 32;
const LOGO_MARK_ICON_SIZE = 18;

export function AppShell({ account, children }: AppShellProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <div className="flex flex-1 flex-col bg-canvas lg:flex-row">
      <header className="flex items-center justify-between border-b border-line bg-surface px-5 py-3.5 lg:hidden">
        <Link href={HOME_PATH} className="flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-lg bg-brand">
            <Image
              src="/icons/package-on-brand-small.svg"
              alt=""
              width={LOGO_MARK_ICON_SIZE}
              height={LOGO_MARK_ICON_SIZE}
            />
          </span>
          <span className="text-lg font-bold">{SERVICE_NAME}</span>
        </Link>
        <button
          type="button"
          aria-label="메뉴"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="flex w-5 flex-col gap-1 py-0.5"
        >
          <span className="h-0.5 w-5 rounded-[1px] bg-content-primary" />
          <span className="h-0.5 w-5 rounded-[1px] bg-content-primary" />
          <span className="h-0.5 w-5 rounded-[1px] bg-content-primary" />
        </button>
      </header>
      <aside
        className={`border-line bg-surface ${isMenuOpen ? 'flex' : 'hidden'} shrink-0 flex-col gap-1 border-b px-5 py-4 lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[264px] lg:border-r lg:border-b-0 lg:px-6 lg:pt-7 lg:pb-6`}
      >
        <Link href={HOME_PATH} className="hidden items-center gap-2.5 pb-6 pl-2 lg:flex">
          <Image src="/images/logo.svg" alt="" width={LOGO_SIZE} height={LOGO_SIZE} />
          <span className="text-xl font-bold">{SERVICE_NAME}</span>
        </Link>
        <Suspense fallback={<Navigation pathname={null} onNavigate={closeMenu} />}>
          <CurrentNavigation onNavigate={closeMenu} />
        </Suspense>
        <div className="hidden flex-1 lg:block" />
        <div className="mt-3 border-t border-line px-3 pt-4 lg:mt-0">{account}</div>
      </aside>
      <main className="flex min-w-0 flex-1 flex-col gap-4 px-5 pt-6 pb-8 lg:gap-6 lg:p-10">
        {children}
      </main>
    </div>
  );
}

type CurrentNavigationProps = {
  onNavigate: () => void;
};

function CurrentNavigation({ onNavigate }: CurrentNavigationProps) {
  return <Navigation pathname={usePathname()} onNavigate={onNavigate} />;
}

type NavigationProps = CurrentNavigationProps & {
  pathname: string | null;
};

function Navigation({ pathname, onNavigate }: NavigationProps) {
  return (
    <nav className="flex flex-col gap-1">
      {NAVIGATION_ITEMS.map((item) => (
        <NavigationLink
          key={item.path}
          path={item.path}
          title={item.title}
          iconPath={item.iconPath}
          isActive={pathname !== null && isCurrentPath(pathname, item.path)}
          onNavigate={onNavigate}
        />
      ))}
    </nav>
  );
}

type NavigationLinkProps = {
  path: string;
  title: string;
  iconPath: string;
  isActive: boolean;
  onNavigate: () => void;
};

function NavigationLink({ path, title, iconPath, isActive, onNavigate }: NavigationLinkProps) {
  return (
    <Link
      href={path}
      aria-current={isActive ? 'page' : undefined}
      onClick={onNavigate}
      className={`flex h-11 items-center gap-3 rounded-[10px] px-3 py-2.5 text-[15px] ${
        isActive ? 'bg-brand-weak font-bold text-brand' : 'font-medium text-content-secondary'
      }`}
    >
      <span
        aria-hidden
        className="size-6 shrink-0 bg-current mask-contain mask-center mask-no-repeat"
        style={{ maskImage: `url(${iconPath})` }}
      />
      {title}
    </Link>
  );
}

function isCurrentPath(pathname: string, path: string) {
  return pathname === path || (path !== HOME_PATH && pathname.startsWith(`${path}/`));
}
