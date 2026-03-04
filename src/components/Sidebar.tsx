'use client';

import { logout } from '@/actions/logout';
import { navLinks } from '@/constants/navLinks';
import { cn } from '@/lib/utils';
import { LogOut } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTransition } from 'react';

export default function Sidebar() {
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const handleLogout = () =>
    startTransition(async () => {
      await logout();
    });

  return (
    <aside className="fixed left-0 z-20 hidden h-[calc(100svh-96px)] w-[15.375rem] flex-col justify-between overflow-y-auto pb-8 pt-14 xl:flex">
      <div className="space-y-2">
        {navLinks.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              'flex h-12 items-center gap-2 pl-7 font-semibold',
              pathname.split('/')[1] === href.replace('/', '')
                ? 'border-r-[3px] border-primary-blue bg-[#D5E6FB] text-primary-blue dark:bg-[#003F87]/50 dark:text-[#003F87]'
                : 'text-tertiary-placeholder hover:bg-[#D5E6FB] hover:bg-opacity-40 dark:hover:bg-[#003F87] dark:hover:bg-opacity-10'
            )}
          >
            <Icon className="size-6" />

            <span className="inline-block leading-10">{label}</span>
          </Link>
        ))}
      </div>

      {/* <Link href="/" className="flex items-center gap-3">
        <span>
          <FaCircleQuestion />{' '}
        </span>
        <p>Help</p>
      </Link> */}

      <button
        onClick={handleLogout}
        type="button"
        disabled={isPending}
        className={cn(
          'flex h-12 w-full items-center gap-2 border-r-[3px] border-transparent pl-7 font-semibold text-tertiary-red hover:border-tertiary-red hover:bg-tertiary-red/10',
          isPending && 'bg-tertiary-red/10'
        )}
      >
        <LogOut />
        <span>{isPending ? 'Logging Out...' : 'Log Out'}</span>
      </button>
    </aside>
  );
}
