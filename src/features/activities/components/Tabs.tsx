'use client';

import { PATHS } from '@/constants/paths';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useUser } from '@/providers/UserProvider';
import MarkAsReadButton from './MarkAsReadButton';

interface Tab {
  label: string;
  href: string;
  type: NotificationType;
}

const tabs: Tab[] = [
  {
    label: 'Transactions',
    href: PATHS.activities,
    type: 'transaction',
  },
  {
    label: 'Messages',
    href: PATHS.messages,
    type: 'message',
  },
  {
    label: 'Updates',
    href: PATHS.updates,
    type: 'update',
  },
];

export default function Tabs() {
  const pathname = usePathname();
  const { user } = useUser();
  const userNotificationsCount = user?.unreadNotificationsCount;

  return (
    <div className="flex gap-3">
      {tabs.map((tab) => {
        const hasNotification = userNotificationsCount && userNotificationsCount[tab.type];
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={cn(
              'text-sm font-bold',
              pathname === tab.href
                ? 'text-black dark:text-white'
                : 'text-[#E2E2E2] dark:text-[#626D7D]',
              hasNotification && 'after:ml-0.5 after:text-destructive after:content-["*"]'
            )}
          >
            {tab.label}
          </Link>
        );
      })}
      {tabs.map(
        (tab) =>
          tab.href === pathname && <MarkAsReadButton key={tab.type} notificationType={tab.type} />
      )}
    </div>
  );
}
