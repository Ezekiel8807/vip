'use client';

import Logo from '@/components/Logo';
import { Skeleton } from '@/components/ui/skeleton';
import { PATHS } from '@/constants/paths';
import { useNotificationNavigation } from '@/hooks/useNotificationNavigation';
import { cn } from '@/lib/utils';
import { useUser } from '@/providers/UserProvider';
import { Bell } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface TopNavbarProp {
  className?: string;
}

export default function TopNavbar({ className }: TopNavbarProp) {
  const router = useRouter();
  const { user } = useUser();
  const { handleNNotificationNavigation } = useNotificationNavigation();

  return (
    <header
      className={cn(
        'position sticky top-0 z-20 hidden h-20 w-full items-center justify-between bg-background px-6 py-2.5 dark:bg-[#0A0A0A] xl:flex',
        className
      )}
    >
      <Logo color="blue" className="dark:hidden" />
      <Logo color="white" className="hidden dark:block" />

      {user ? (
        <div className="flex items-center p-2.5 pr-0">
          <button
            onClick={handleNNotificationNavigation}
            type="button"
            className="relative rounded-full p-2 hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            <Bell />
            {Boolean(user?.unreadNotificationsCount?.all) &&
              user?.unreadNotificationsCount?.all && (
                <div
                  className={cn(
                    'absolute left-[calc(100%-20px)] top-1 grid place-content-center rounded-full bg-tertiary-red px-1 text-[8px] text-white',
                    user?.unreadNotificationsCount?.all <= 99 && 'size-3'
                  )}
                >
                  {user?.unreadNotificationsCount?.all > 99
                    ? '99+'
                    : user?.unreadNotificationsCount?.all}
                </div>
              )}
          </button>
          <button
            type="button"
            className="ml-1 flex cursor-pointer items-center gap-2"
            onClick={() => router.push(PATHS.dashboard)}
          >
            <p className="font-bold">Hi, {user.user.firstName}</p>
            <div className="dark:primary-border grid size-10 place-content-center rounded-full border border-primary-blue text-sm font-medium">
              {user.user.firstName[0]} {user.user.lastName[0]}
            </div>{' '}
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-2 p-2.5">
          <Skeleton className="h-2.5 w-40" />
          <Skeleton className="size-8 rounded-full" />
        </div>
      )}
    </header>
  );
}
