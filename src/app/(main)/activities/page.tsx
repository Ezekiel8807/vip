'use client';

import { useUserNotificationsQuery } from '@/features/activities/hooks/useActivities';
import { cn } from '@/lib/utils';
import dayjs from 'dayjs';
import { useSearchParams } from 'next/navigation';
import Pagination from '@/components/Pagination';
import EmptyState from '@/features/activities/components/EmptyState';

export default function Transactions() {
  const searchParams = useSearchParams();
  const { data: notifications, status } = useUserNotificationsQuery({
    type: 'transaction',
    page: searchParams.get('page') || '1',
  });

  if (status === 'pending')
    return (
      <div className="grid h-full min-h-96 place-content-center text-xs text-grey-3">
        Loading messages...
      </div>
    );

  if (!notifications?.data.notifications.length) return <EmptyState text="No transactions found" />;

  return (
    <div className="flex flex-1 flex-col overflow-y-hidden">
      <ul className="flex flex-1 flex-col space-y-6 overflow-y-auto py-3">
        {notifications.data.notifications.map((notification) => (
          <li key={notification._id} className={cn(notification.status === 'read' && 'opacity-50')}>
            <p className="text-10 text-grey-3">
              {dayjs(notification.createdAt).format('MMM DD, YYYY')}
            </p>
            <p className="text-sm font-medium">{notification.title}</p>
            <p className="text-xs text-grey-3">{notification.message}</p>
          </li>
        ))}
      </ul>
      <Pagination itemsPerPage={20} totalItems={notifications.data.notificationsCount} />
    </div>
  );
}
