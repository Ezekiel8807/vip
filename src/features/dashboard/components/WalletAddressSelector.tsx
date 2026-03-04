'use client';

import useGetAssetList from '@/hooks/useGetAssetsList';
import { useEffect, useState } from 'react';
import CopyButton from '@/components/CopyButton';
import { truncateTransactionId } from '@/lib/helpers/truncateTransactionId';
import useDetectClickOut from '@/hooks/useDetectClickOut';
import { ChevronDown } from 'lucide-react';
import { getCoinDetails } from '@/lib/helpers/getCoinDetails';
import Image from 'next/image';
import { FaCaretRight } from 'react-icons/fa';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import { useGetWalletAddresses } from '../hooks/queries';

export default function WalletAddressSelector() {
  const { assetsList } = useGetAssetList('deposit');
  const { data: walletAddresses } = useGetWalletAddresses('deposit');
  const [selectedAsset, setSelectedAsset] = useState<AssetList | null>(null);
  const [selectedNetwork, setSelectedNetwork] = useState<AssetNetwork | null>(null);
  const coinImage = getCoinDetails(selectedAsset?.currency).iconUrl;
  const { open, setOpen, triggerRef, nodeRef } = useDetectClickOut<HTMLDivElement>();

  const selectedWalletAddress = walletAddresses?.data?.find(
    (walletAddress) => walletAddress.network?.toLowerCase() === selectedNetwork?.name.toLowerCase()
  );

  useEffect(() => {
    if (assetsList.length) {
      setSelectedAsset(assetsList[0]);
      setSelectedNetwork(assetsList[0].networks[0]);
    }
  }, [assetsList]);

  if (!selectedAsset) return <Skeleton className="h-12 w-full rounded-[.625rem] bg-[#191919]" />;

  return (
    <div className="primary-border flex h-12 w-full rounded-[.625rem] border bg-[#C2C4CF1A]">
      <div className="primary-border flex flex-1 items-center justify-between gap-1 truncate rounded-[.625rem] rounded-r-none border-r p-2.5">
        <p className="truncate text-xs font-bold text-white">
          {truncateTransactionId(
            selectedWalletAddress?.address || '',
            selectedAsset.networks.length > 1 ? 6 : 10
          )}
        </p>
        <CopyButton className="text-white/60" value={selectedWalletAddress?.address} />
      </div>

      <div className="relative">
        <button
          type="button"
          className="flex h-full items-center gap-1 p-2.5 text-xs text-white"
          ref={triggerRef}
        >
          <Image height={16} width={16} alt={selectedAsset.currency} src={coinImage} />
          {selectedAsset.currency?.toUpperCase()}
          {selectedAsset.networks.length > 1 && ` (${selectedNetwork?.name.toUpperCase()})`}

          <ChevronDown size={16} className="text-tertiary-placeholder" />
        </button>

        {open && (
          <div
            ref={nodeRef}
            className="bg-primary-background primary-divide primary-border absolute right-0 top-[calc(100%+0.5rem)] z-20 w-[140px] divide-y rounded-md border bg-black"
          >
            {assetsList.map((asset) => {
              const { iconUrl } = getCoinDetails(asset.currency);
              const hasMultipleNetworks = asset.networks.length > 1;
              const isSelected = selectedAsset?.currency === asset.currency;
              return (
                <div
                  className={cn(
                    'group relative first:rounded-t-md last:rounded-b-md',
                    isSelected && 'bg-primary-blue dark:text-white'
                  )}
                  key={asset.currency}
                >
                  <button
                    type="button"
                    className="flex h-12 w-full cursor-pointer items-center gap-1 p-2.5 text-xs text-white"
                    onClick={() => {
                      if (hasMultipleNetworks) return;
                      setSelectedNetwork(asset.networks[0]);
                      setSelectedAsset(asset);
                      setOpen(false);
                    }}
                  >
                    <Image
                      height={16}
                      width={16}
                      alt={selectedAsset.currency}
                      src={iconUrl}
                      className="object-contain"
                    />
                    {asset.currency?.toUpperCase()}
                    {hasMultipleNetworks && <FaCaretRight className="ml-auto" />}
                  </button>
                  {hasMultipleNetworks && (
                    <div className="primary-divide primary-border absolute right-full top-0 hidden flex-col divide-y overflow-hidden rounded-md border bg-black group-hover:flex">
                      {asset.networks.map((network) => (
                        <button
                          key={network.name}
                          type="button"
                          className={cn(
                            'flex h-12 w-full cursor-pointer items-center gap-1 p-2.5 text-xs text-white',
                            selectedNetwork === network && 'bg-primary-blue dark:text-white'
                          )}
                          onClick={() => {
                            setSelectedNetwork(network);
                            setSelectedAsset(asset);
                            setOpen(false);
                          }}
                        >
                          {network.name?.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
