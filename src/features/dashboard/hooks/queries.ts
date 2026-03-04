// dashboard.ts

import { API_ENDPOINTS } from '@/constants/apiEndpoints';
import { QUERY_KEYS } from '@/constants/queryKeys';
import { axiosClient } from '@/lib/axiosClient';
import { getAuthToken } from '@/lib/cookiesUtils';
import { useMutation, useQuery } from '@tanstack/react-query';

export const getUser = async (): Promise<UserProfileResponse> => {
  const res = await axiosClient.get(API_ENDPOINTS.getUser);
  return res.data;
};

const getRates = async (): Promise<RatesResponse> => {
  const res = await axiosClient.get(API_ENDPOINTS.getRates);
  return res.data;
};

const getAssetData = async (coin: string, transactionType: string): Promise<AssetDataResponse> => {
  const res = await axiosClient.get(API_ENDPOINTS.getAssetData(coin, transactionType));
  return res.data;
};

const getSwapAssetData = async (
  fromAsset: CoinType,
  toAsset: CoinType
): Promise<SwapAssetDataResponse> => {
  const res = await axiosClient.get(API_ENDPOINTS.getSwapAssetData(fromAsset, toAsset));
  return res.data;
};

const getWalletAddress = async (id: string): Promise<GetWalletAddressResponse> => {
  const res = await axiosClient.get(API_ENDPOINTS.getWalletAddress(id));
  return res.data;
};

const getWalletAddresses = async (
  type: 'sell' | 'deposit' = 'sell'
): Promise<UserWalletAddressesResponse> => {
  const res = await axiosClient.get(API_ENDPOINTS.getWalletAddresses(type));
  return res.data;
};

const nairaDeposit = async (body: NairaDepositPayload): Promise<NairaTopUpResponse> => {
  const res = await axiosClient.post(API_ENDPOINTS.nairaDeposit, body);
  return res.data;
};

const internalAssetTransfer = async (body: InternalAssetTransferPayload) => {
  const res = await axiosClient.post(API_ENDPOINTS.internalAssetTransfer, body);
  return res.data;
};

const validateUsername = async (
  body: ValidateUsernamePayload
): Promise<ValidateUsernameResponse> => {
  const res = await axiosClient.post(API_ENDPOINTS.validateUsername, body);
  return res.data;
};

const getWalletsBalance = async (): Promise<WalletBalancesResponse> => {
  const res = await axiosClient.get(API_ENDPOINTS.getWalletsBalance);
  return res.data;
};

const externalWalletWithdrawal = async (body: ExternalWalletWithdrawalPayload) => {
  const res = await axiosClient.post(API_ENDPOINTS.externalWalletWithdrawal, body);
  return res.data;
};

const sendTransactionOtp = async () => {
  const res = await axiosClient.post(API_ENDPOINTS.sendTransactionOtp);
  return res.data;
};

const sellAsset = async (body: SellAssetPayload) => {
  const res = await axiosClient.post(API_ENDPOINTS.sellAsset, body);
  return res.data;
};

const buyAsset = async (body: BuyAssetPayload) => {
  const res = await axiosClient.post(API_ENDPOINTS.buyAsset, body);
  return res.data;
};

const getSwappableCoins = async (coin: CoinType): Promise<SwappableCoinsResponse> => {
  const res = await axiosClient.get(API_ENDPOINTS.getSwappableCoins(coin));
  return res.data;
};

const getTopUpDataVariation = async (network: string) => {
  const res = await axiosClient.get(API_ENDPOINTS.getTopUPDataVariation(network));
  return res.data;
};

const autoDetectNetworkProvider = async (
  phoneNumber: string,
  countryCode: string
): Promise<DetectNetworkProvider> => {
  const res = await axiosClient.get(
    API_ENDPOINTS.autoDetectNetworkProvider(phoneNumber, countryCode)
  );
  return res.data;
};

const getNetworkOperators = async (countryCode: string): Promise<Operator[]> => {
  const res = await axiosClient.get(API_ENDPOINTS.getNetworkOperators(countryCode), {
    params: {
      includeBundles: true,
      includeData: true,
      includePin: true,
      suggestedAmount: true,
      suggestedAmountMap: true,
    },
  });

  return res.data;
};

// "from" and "to" are in uppercase
const getUsdAndNgnConversion = async (
  amount: number | undefined,
  from: string,
  to: string
): Promise<UsdNgnConversionResponse> => {
  const res = await axiosClient.get('/util/convert-currency', {
    params: {
      amount,
      from,
      to,
    },
  });

  return res.data;
};

const confirmTransaction = async (
  body: ConfirmTransactionPayload
): Promise<ConfirmTransactionResponse> => {
  const res = await axiosClient.post(API_ENDPOINTS.confirmTransaction, body);
  return res.data;
};

const createSwapQuote = async (body: CreateSwapQuotePayload): Promise<CreateSwapQuoteResponse> => {
  const res = await axiosClient.post(API_ENDPOINTS.createSwapQuote, body);
  return res.data;
};

const acceptSwapQuote = async (body: AcceptSwapQuotePayload) => {
  const res = await axiosClient.post(API_ENDPOINTS.acceptSwapQuote, body);
  return res.data;
};

// React Queries
const useGetUser = () =>
  useQuery({
    queryKey: [QUERY_KEYS.getUser, getAuthToken()],
    queryFn: getUser,
    enabled: !!getAuthToken(),
  });

const useGetTopUpDAtaVariation = ({ network, enabled }: { network: string; enabled: boolean }) =>
  useQuery({
    queryKey: [QUERY_KEYS.getTopUpDataVariation, network],
    queryFn: () => getTopUpDataVariation(network),
    enabled,
  });

const useAutoDetectNetworkProvider = ({
  countryCode = 'NG',
  phoneNumber,
  enabled,
}: {
  countryCode?: string;
  phoneNumber: string;
  enabled: boolean;
}) =>
  useQuery({
    queryKey: [QUERY_KEYS.autoDetectNetworkProvider, phoneNumber],
    queryFn: () => autoDetectNetworkProvider(phoneNumber, countryCode),
    enabled,
  });

const useGetNetworkOperators = (countryCode: string) =>
  useQuery({
    queryKey: ['NetworkOperators', countryCode],
    queryFn: () => getNetworkOperators(countryCode),
    enabled: !!countryCode,
  });

const useGetUsdAndNgnConversion = (
  amount: number | undefined,
  from: string,
  to: string,
  enabled: boolean
) =>
  useQuery({
    queryKey: ['usdNgnConversions', amount, from, to],
    queryFn: () => getUsdAndNgnConversion(amount, from, to),
    enabled,
  });

const useGetWalletAddress = (id: string) =>
  useQuery({
    queryFn: () => getWalletAddress(id),
    queryKey: [QUERY_KEYS.getWalletAddress],
  });

const useGetWalletAddresses = (type: 'sell' | 'deposit' = 'sell') =>
  useQuery({
    queryFn: () => getWalletAddresses(type),
    queryKey: [QUERY_KEYS.getWalletAddresses, type],
  });

const useGetRatesQuery = () =>
  useQuery({
    queryFn: getRates,
    queryKey: [QUERY_KEYS.getRates],
  });

const useGetAssetDataQuery = (coin: string, transactionType: string, shouldFetch?: boolean) =>
  useQuery({
    queryFn: () => getAssetData(coin, transactionType),
    queryKey: [QUERY_KEYS.getAssetData, coin, transactionType],
    enabled: shouldFetch,
  });

const useGetSwapAssetDataQuery = (fromAsset: CoinType, toAsset: CoinType) =>
  useQuery({
    queryFn: () => getSwapAssetData(fromAsset, toAsset),
    queryKey: ['getAssetData', fromAsset, toAsset],
  });

const useNairaDepositMutation = () => useMutation({ mutationFn: nairaDeposit });

const useInternalAssetTransferMutation = () => useMutation({ mutationFn: internalAssetTransfer });

const useValidateUsername = () => useMutation({ mutationFn: validateUsername });

const useGetWalletsBalanceQuery = () =>
  useQuery({
    queryFn: getWalletsBalance,
    queryKey: [QUERY_KEYS.getWalletBalances],
  });

const useExternalWalletWithdrawalMutation = () =>
  useMutation({ mutationFn: externalWalletWithdrawal });
const useSendTransactionOtp = () => useMutation({ mutationFn: sendTransactionOtp });

const useSellAssetMutation = () => useMutation({ mutationFn: sellAsset });

const useBuyAssetMutation = () => useMutation({ mutationFn: buyAsset });

const useConfirmTransactionMutation = () => useMutation({ mutationFn: confirmTransaction });

const useGetSwappableCoins = (coin: CoinType | null) =>
  useQuery({
    queryFn: () => (coin ? getSwappableCoins(coin) : Promise.resolve(null)),
    queryKey: [QUERY_KEYS.getSwappableCoins, coin],
    enabled: !!coin,
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
  });

const useCreateSwapQuoteMutation = () => useMutation({ mutationFn: createSwapQuote });

const useAcceptSwapQuoteMutation = () => useMutation({ mutationFn: acceptSwapQuote });

export {
  useAcceptSwapQuoteMutation,
  useBuyAssetMutation,
  useConfirmTransactionMutation,
  useCreateSwapQuoteMutation,
  useExternalWalletWithdrawalMutation,
  useGetAssetDataQuery,
  useGetRatesQuery,
  useGetSwapAssetDataQuery,
  useGetSwappableCoins,
  useGetUser,
  useGetWalletAddress,
  useGetWalletAddresses,
  useGetWalletsBalanceQuery,
  useInternalAssetTransferMutation,
  useNairaDepositMutation,
  useSellAssetMutation,
  useSendTransactionOtp,
  useValidateUsername,
  sendTransactionOtp,
  useGetTopUpDAtaVariation,
  useAutoDetectNetworkProvider,
  useGetNetworkOperators,
  useGetUsdAndNgnConversion,
};
