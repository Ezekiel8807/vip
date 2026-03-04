'use client';

import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import useGetAssetList from '@/hooks/useGetAssetsList';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { Copy } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { useEffect, useMemo, useState } from 'react';
import { IoIosAlert } from 'react-icons/io';
import { useGetAssetDataQuery } from '../hooks/queries';
import WalletsDropdown from './WalletsDropdown';

interface WalletAddressProps {
  type: 'sell' | 'deposit';
  defaultAssetValue: CoinType | null;
}

export default function WalletAddress({ type, defaultAssetValue }: WalletAddressProps) {
  const [selectedWallet, setSelectedWallet] = useState<CoinType | undefined>(
    defaultAssetValue ?? undefined
  );

  // const { data: rates, isLoading: isRatesLoading, error: ratesError } = useGetRatesQuery();
  const { data: sellAssetData, isLoading: isSellAssetDataLoading } = useGetAssetDataQuery(
    selectedWallet as CoinType,
    'sell'
  );

  const { assetsList, walletAddresses, isAssetsListLoading, error } = useGetAssetList(type);
  const [selectedNetwork, setSelectedNetwork] = useState<AssetNetworkValue>();
  const { toast } = useToast();
  const { getApiError } = useHandleApiError();

  const selectedNetworkWalletAddress: string = useMemo(() => {
    const selectedAsset = assetsList?.find((asset) => asset.currency === selectedWallet);
    const selectedAssetNetworkName = selectedAsset?.networks.find(
      (network) => network.value === selectedNetwork
    )?.name;

    return (
      walletAddresses?.find(
        (address) => address.network?.toLowerCase() === selectedAssetNetworkName?.toLowerCase()
      )?.address || ''
    );
  }, [assetsList, selectedNetwork, selectedWallet, walletAddresses]);

  const copyWalletAddress = () => {
    window.navigator.clipboard.writeText(selectedNetworkWalletAddress);
    toast({ title: 'Wallet address copied!', duration: 2000 });
  };

  const networkOptions = useMemo(() => {
    return (
      assetsList?.find((asset) => asset.currency.toLowerCase() === selectedWallet?.toLowerCase())
        ?.networks || []
    );
  }, [assetsList, selectedWallet]);

  useEffect(() => {
    if (networkOptions.length > 0) {
      setSelectedNetwork(networkOptions[0].value);
    }
  }, [networkOptions]);

  if (isAssetsListLoading)
    return (
      <div className="grid h-full place-content-center py-10 text-center text-sm text-grey-3">
        Fetching wallet address...
      </div>
    );

  if (!assetsList)
    return (
      <div className="grid h-full place-content-center py-10 text-center text-sm text-grey-3">
        {getApiError(error) || 'Error fetching wallet address'}
      </div>
    );

  if (!selectedNetwork) return null;

  return (
    <>
      <div className="space-y-2.5">
        <div className="relative mb-8">
          <p className="absolute right-4 top-5 z-10 text-xs font-bold text-[#3B5998]">
            {/* {ratesError && 'Error fetching rate'} */}
            {isSellAssetDataLoading && 'Fetching rate...'}
            Sell at ₦{sellAssetData?.data.usdngnRate.toLocaleString()}
            /$
          </p>
          <WalletsDropdown
            selectedWallet={selectedWallet}
            onChange={(wallet) => setSelectedWallet(wallet)}
            assetsList={assetsList}
          />
        </div>

        <div className="mx-auto h-[189px] w-[11.813rem] bg-white p-2">
          <QRCodeSVG value={selectedNetworkWalletAddress} className="size-full" />
        </div>

        <label htmlFor="network" className="flex flex-col">
          <span className="mb-1 text-xs"> Network</span>
          <Select
            value={selectedNetwork}
            onValueChange={(value: AssetNetworkValue) => {
              setSelectedNetwork(value);
            }}
          >
            <SelectTrigger id="network" className="w-full bg-white dark:bg-[#0A0A0A]">
              <SelectValue placeholder="Select Network" />
            </SelectTrigger>
            <SelectContent>
              {networkOptions.map((network) => (
                <SelectItem key={network.value} value={network.value}>
                  {network.name.toUpperCase()}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </label>

        <div>
          <span className="text-xs">Address</span>
          <button
            type="button"
            onClick={copyWalletAddress}
            className="rounded-5 mt-1 flex h-11 w-full items-center justify-between gap-4 px-3 text-sm ring-1 ring-inset ring-input transition-colors hover:bg-gray-100 dark:bg-[#0A0A0A] dark:hover:bg-[#121212]"
          >
            <span className="truncate text-black dark:text-white">
              {selectedNetworkWalletAddress}
            </span>

            <div className="flex items-center gap-2 text-primary-blue dark:text-primary-sky">
              Copy
              <Copy size={16} />
            </div>
          </button>
        </div>

        <div className="dark:bg-[##E3C73B]/[6%] flex gap-1.5 rounded-lg border border-primary-yellow bg-primary-yellow/[6%] p-3.5 text-black/80 dark:border-[#E3C73B] dark:text-white/80">
          <IoIosAlert className="mt-0.5 shrink-0 text-tertiary-red" />
          <span className="text-sm">
            Please ensure that the receiving address is on{' '}
            <b className="uppercase">
              {networkOptions.find((network) => network.value === selectedNetwork)?.name}
            </b>{' '}
            Network to avoid loss of asset.
          </span>
        </div>

        <p className="text-xs">
          Min. Deposit: {sellAssetData?.data.minSellAmount} {selectedWallet?.toUpperCase()}
        </p>
      </div>
      <Button onClick={copyWalletAddress} className="mx-auto mt-8 block w-full max-w-[22rem]">
        Copy Address
      </Button>
    </>
  );
}
