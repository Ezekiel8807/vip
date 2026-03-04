'use client';

import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';
import { useUser } from '@/providers/UserProvider';
import { PATHS } from '@/constants/paths';
import { useRouter } from 'nextjs-toploader/app';
import { useNotificationNavigation } from '@/hooks/useNotificationNavigation';
import { navLinks } from '@/constants/navLinks';

function NotificationCount() {
  const { user } = useUser();

  if (!user?.unreadNotificationsCount?.all) return null;

  return (
    <div
      className={cn(
        'absolute -top-1 right-0 grid place-content-center rounded-full bg-tertiary-red px-1 text-[8px] text-white',
        user.unreadNotificationsCount.all <= 99 && 'size-3'
      )}
    >
      {user.unreadNotificationsCount.all > 99 ? '99+' : user.unreadNotificationsCount.all}
    </div>
  );
}

export default function BottomNavbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { handleNNotificationNavigation } = useNotificationNavigation();

  const onNavigate = (href: string) => {
    if (href === PATHS.activities) {
      handleNNotificationNavigation();
    } else {
      router.push(href);
    }
  };
  return (
    <div className="fixed bottom-0 z-10 flex h-[5.25rem] w-full items-center justify-between bg-white px-4 shadow-[0px_-4px_4px_0px_rgba(0,0,0,0.05)] dark:bg-[#0A0A0A] sm:justify-center sm:gap-8 xl:hidden">
      {navLinks.map(({ href, label, icon: Icon }) => {
        return (
          <button
            key={href}
            type="button"
            onClick={() => onNavigate(href)}
            className={cn(
              'relative flex h-full flex-col items-center justify-center gap-2 py-3 sm:flex-row-reverse',
              pathname.split('/')[1] === href.replace('/', '')
                ? 'font-medium text-primary-blue'
                : 'text-grey-3'
            )}
          >
            <span className="grid size-5 shrink-0 place-content-center">
              <Icon className="h-full w-full shrink-0" />
            </span>
            <span className="relative text-sm">
              {label}
              {href === PATHS.activities && <NotificationCount />}
            </span>
          </button>
        );
      })}
    </div>
  );
}
