import { useGetWalletAddresses } from '@/features/dashboard/hooks/queries';
import { getCoinDetails } from '@/lib/helpers/getCoinDetails';
import { useUser } from '@/providers/UserProvider';
import { useMemo } from 'react';
import { useGetAssetCurrencies } from './queries';

const useGetAssetList = (type: 'sell' | 'deposit') => {
  const { user, isUserLoading } = useUser();
  const {
    data: walletAddresses,
    isLoading: isLoadingWalletAddresses,
    error: walletAddressesError,
  } = useGetWalletAddresses(type);
  const { data: assetCurrencies, isLoading: isLoadingAssetCurrencies } = useGetAssetCurrencies();

  const assetsList = useMemo<AssetList[]>(() => {
    if (!user || !assetCurrencies) return [];
    return assetCurrencies.map((asset) => {
      const currencyLower = asset.currency?.toLowerCase() as CoinType;
      const { coinNetwork } = getCoinDetails(currencyLower);
      const balance = user.user.wallet.find((w) => w.currency === currencyLower)?.amount || 0;
      return {
        currency: currencyLower,
        fullName: coinNetwork,
        balance,
        networks: asset.networks,
      };
    });
  }, [assetCurrencies, user]);

  return {
    assetsList,
    isAssetsListLoading: isLoadingWalletAddresses || isUserLoading || isLoadingAssetCurrencies,
    error: walletAddressesError,
    walletAddresses: walletAddresses?.data,
  };
};

export default useGetAssetList;
