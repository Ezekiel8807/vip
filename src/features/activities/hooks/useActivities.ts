import { API_ENDPOINTS } from '@/constants/apiEndpoints';
import { QUERY_KEYS } from '@/constants/queryKeys';
import { axiosClient } from '@/lib/axiosClient';
import { buildQueryString } from '@/lib/helpers/buildQueryString';
import { useQuery } from '@tanstack/react-query';

const userNotifications = async ({
  type,
  page,
}: {
  type: NotificationType;
  page: string;
}): Promise<GetUserNotificationsResponse> => {
  const res = await axiosClient.get(
    `${buildQueryString(`${API_ENDPOINTS.userNotificattions}/${type}`, { perPage: '10', page })}`
  );
  return res.data;
};

const markNotificationsRead = async (
  type: NotificationType
): Promise<GetUserNotificationsResponse> => {
  const res = await axiosClient.get(`${API_ENDPOINTS.markNotificationRead}/${type}`);
  return res.data;
};

const useUserNotificationsQuery = ({ type, page }: { type: NotificationType; page: string }) =>
  useQuery({
    queryKey: [QUERY_KEYS.getUserNotifications, type, page],
    queryFn: () => userNotifications({ type, page }),
  });
const useMarkkNotificationQuery = ({
  type,
  enabled,
}: {
  type: NotificationType;
  enabled: boolean;
}) =>
  useQuery({
    queryKey: [QUERY_KEYS.getUserNotifications, type],
    queryFn: () => markNotificationsRead(type),
    enabled,
  });

export { markNotificationsRead, useUserNotificationsQuery, useMarkkNotificationQuery };
