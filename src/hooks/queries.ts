import { API_ENDPOINTS } from '@/constants/apiEndpoints';
import { QUERY_KEYS } from '@/constants/queryKeys';
import { axiosClient } from '@/lib/axiosClient';
import { useMutation, useQuery } from '@tanstack/react-query';
import { buildQueryString } from '../lib/helpers/buildQueryString';

const getTransactions = async ({
  category,
  asset,
  startDate,
  endDate,
  transactionType,
}: TransactionFilter): Promise<TransactionsResponse> => {
  const res = await axiosClient.get(
    buildQueryString(API_ENDPOINTS.getTransactions, {
      category,
      asset,
      startDate,
      endDate,
      transactionType,
    })
  );
  return res.data;
};

const getAssetCurrencies = async (): Promise<AssetCurrencyResponse> => {
  const response = await axiosClient.get(API_ENDPOINTS.getAssetCurrencies);
  return response.data;
};

const generateStatement = async ({
  startDate,
  endDate,
  asset,
}: {
  startDate: string;
  endDate: string;
  asset?: CoinType;
}) => {
  const response = await axiosClient.get(
    buildQueryString(API_ENDPOINTS.generateStatement, {
      startDate,
      endDate,
      asset,
      category: 'wallet',
    })
  );
  return response.data;
};

const trackAnalyticsEvent = async (payload: TrackEventPayload) => {
  const response = await axiosClient.post(API_ENDPOINTS.analytics.track, payload);
  return response.data;
};

const useGetTransactionsQuery = ({
  category,
  asset,
  startDate,
  endDate,
  transactionType,
}: TransactionFilter) =>
  useQuery({
    queryFn: () => getTransactions({ category, asset, startDate, endDate, transactionType }),
    queryKey: [QUERY_KEYS.getTransactions, category, asset, startDate, endDate, transactionType],
  });

const useGetAssetCurrencies = () => {
  return useQuery({
    queryKey: [QUERY_KEYS.getAssetCurrencies],
    queryFn: getAssetCurrencies,
  });
};

const useGenerateStatement = ({
  startDate,
  endDate,
  asset,
  enabled,
}: {
  startDate: string;
  endDate: string;
  asset: CoinType;
  enabled: boolean;
}) => {
  return useQuery({
    queryKey: [QUERY_KEYS.exportStatement, startDate, endDate, asset],
    queryFn: () => generateStatement({ startDate, endDate, asset }),
    enabled,
  });
};

const useTrackAnalyticsEvent = () =>
  useMutation({
    mutationFn: trackAnalyticsEvent,
  });

export {
  useGetAssetCurrencies,
  useGetTransactionsQuery,
  useGenerateStatement,
  useTrackAnalyticsEvent,
};
