'use client';

import { useState } from 'react';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/constants/queryKeys';
import { cn } from '@/lib/utils';
import { useUser } from '@/providers/UserProvider';
import { markNotificationsRead } from '../hooks/useActivities';

export default function MarkAsReadButton({
  notificationType,
}: {
  notificationType: NotificationType;
}) {
  const [isMarkingNotificationsRead, setIsMarkingNotificationsRead] = useState<boolean>(false);
  const { alertApiError } = useHandleApiError();
  const { user } = useUser();
  const userNotificationsCount = user?.unreadNotificationsCount;
  const queryClient = useQueryClient();

  const handleMarkNotificationsRead = async () => {
    try {
      setIsMarkingNotificationsRead(true);
      await markNotificationsRead(notificationType);
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.getUser],
      });
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.getUserNotifications],
      });
    } catch (error) {
      alertApiError(error);
    } finally {
      setIsMarkingNotificationsRead(false);
    }
  };

  if (!userNotificationsCount || !userNotificationsCount[notificationType]) return null;

  return (
    <button
      type="button"
      className={cn(
        'ml-auto text-xs text-primary-blue hover:underline dark:text-primary-sky sm:right-6',
        isMarkingNotificationsRead && 'cursor-progress'
      )}
      onClick={handleMarkNotificationsRead}
    >
      {isMarkingNotificationsRead ? 'Marking as read...' : ' Mark as read'}
    </button>
  );
}
