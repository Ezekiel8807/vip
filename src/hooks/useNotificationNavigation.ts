import { useUser } from '@/providers/UserProvider';
import { useRouter } from 'nextjs-toploader/app';
import { PATHS } from '@/constants/paths';

export const useNotificationNavigation = () => {
  const { user } = useUser();
  const userNotificationsCount = user?.unreadNotificationsCount;
  const router = useRouter();
  const handleNNotificationNavigation = () => {
    if (userNotificationsCount?.transaction) {
      router.push(PATHS.activities);
      return;
    }
    if (userNotificationsCount?.message) {
      router.push(PATHS.messages);
      return;
    }
    if (userNotificationsCount?.update) {
      router.push(PATHS.updates);
      return;
    }
    router.push(PATHS.activities);
  };
  return { handleNNotificationNavigation };
};
