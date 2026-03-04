import { getCoinDetails } from '@/lib/helpers/getCoinDetails';
import { cn } from '@/lib/utils';
import { ChevronRight } from 'lucide-react';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import useGetAssetList from '@/hooks/useGetAssetsList';
import { useRouter } from 'nextjs-toploader/app';
import AssetsLoader from './AssetsLoader';

interface SelectAssetProps {
  setSelectedAsset: (asset: CoinType | null) => void;
  selectedAsset: CoinType | null;
  onContinue: () => void;
  type: 'deposit' | 'sell';
  showNaira?: boolean;
  selectAssetTo?: string;
}

export default function SelectAsset({
  selectedAsset,
  setSelectedAsset,
  onContinue,
  type,
  selectAssetTo,
  showNaira = false,
}: SelectAssetProps) {
  const { assetsList, isAssetsListLoading, error } = useGetAssetList(type);
  const { getApiError } = useHandleApiError();

  const router = useRouter();

  if (isAssetsListLoading) return <AssetsLoader />;

  const displayAssetsList = showNaira
    ? [{ currency: 'ngn' as CoinType, fullName: 'Naira', balance: 0, networks: [] }, ...assetsList]
    : assetsList;

  if (assetsList)
    return (
      <div className="space-y-8">
        <div className="space-y-2">
          <h5 className="text-sm font-normal text-[#080808] dark:text-white">
            Select asset to {selectAssetTo}
          </h5>
          {displayAssetsList.map(({ currency, fullName }) => {
            const { CoinLogo } = getCoinDetails(currency);
            return (
              <button
                key={currency}
                type="button"
                className={cn(
                  'primary-border flex w-full items-center justify-between rounded-[0.625rem] border p-3 dark:hover:bg-[#87BEFF1F]/[3%]',
                  selectedAsset === currency && 'bg-[#87BEFF1F]/[12%]'
                )}
                onClick={() => {
                  if (showNaira && currency === 'ngn') {
                    router.push('/dashboard/wallet/ngn');
                  } else {
                    setSelectedAsset(currency);
                    onContinue();
                  }
                }}
              >
                <div className="flex items-center gap-2">
                  <CoinLogo />
                  <div>
                    <p className="text-sm font-semibold uppercase">
                      {fullName} ({currency.toUpperCase()})
                    </p>
                  </div>
                </div>
                <ChevronRight className="text-new-group-grey" />
              </button>
            );
          })}
        </div>
      </div>
    );

  return <div className="grid place-content-center py-10 text-sm">{getApiError(error)}</div>;
}
