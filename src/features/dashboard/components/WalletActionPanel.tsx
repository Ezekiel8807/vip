'use client';

import Modal from '@/components/Modal';
import { PATHS } from '@/constants/paths';
import { useCopy } from '@/hooks/useCopy';
import useDetectClickOut from '@/hooks/useDetectClickOut';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { getCoinDetails } from '@/lib/helpers/getCoinDetails';
import { truncateTransactionId } from '@/lib/helpers/truncateTransactionId';
import { cn } from '@/lib/utils';
import { useUser } from '@/providers/UserProvider';
import { Copy } from 'lucide-react';
import { useParams, usePathname, useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { FaCaretDown } from 'react-icons/fa';
import BackIconButton from '../../../components/BackIconButton';
import { useGetRatesQuery, useGetWalletAddresses } from '../hooks/queries';
import NairaTopUpDetails from './NairaTopUpDetails';
import WalletActionPanelLoader from './WalletActionPanelLoader';
import WalletBalance from './WalletBalance';
import NairaTopUpAmount from './NairaTopUpAmount';

const NAIRA_DEPOSIT_PATH_NAME = '/dashboard/wallet/ngn';

export default function WalletActionPanel() {
  const router = useRouter();
  const pathname = usePathname();

  const { assetName } = useParams<{ assetName: CoinType }>();
  const [topUpDetails, setTopUpDetails] = useState<NairaTopUpData>();
  const [openTopUpDetailsModal, seOpenTopUpDetailsModal] = useState(false);

  const {
    data: walletAddresses,
    isLoading: isLoadingWalletAddress,
    error: walletAddressError,
  } = useGetWalletAddresses('deposit');
  const { user, isUserLoading } = useUser();
  const { data: rates, isLoading: isLoadingRates, error: RatesError } = useGetRatesQuery();
  const { getApiError } = useHandleApiError();

  const [selectedNetwork, setSelectedNetwork] = useState<Uppercase<AssetNetworkName> | null>(null);

  const networkOptions = useMemo(() => {
    return (
      walletAddresses?.data.filter(
        (wallet) => wallet.currency.toLowerCase() === assetName.toLowerCase()
      ) || []
    );
  }, [walletAddresses, assetName]);

  useEffect(() => {
    if (networkOptions.length > 0) {
      setSelectedNetwork(networkOptions[0].network);
    }
  }, [networkOptions]);

  const walletAddress = useMemo(() => {
    return walletAddresses?.data.find(
      (wallet) => wallet.network.toLowerCase() === selectedNetwork?.toLowerCase()
    );
  }, [walletAddresses, selectedNetwork]);

  const { coinNetwork } = getCoinDetails(assetName);
  const { copy } = useCopy();
  const { open, setOpen, triggerRef, nodeRef } = useDetectClickOut<HTMLDivElement>();

  if (isLoadingWalletAddress || isUserLoading || isLoadingRates) return <WalletActionPanelLoader />;

  if (user && rates && !walletAddressError)
    return (
      <div className="relative flex max-w-[42rem] flex-col gap-5 rounded-b-3xl xl:gap-6 xl:rounded-3xl xl:bg-white xl:px-6 xl:pb-6 xl:pt-3 xl:dark:bg-[#0D0D0D]">
        <header className="-ml-2 flex items-center gap-1.5 py-3 text-black dark:text-white xl:-my-2">
          <BackIconButton className="hover:bg-grey-800 xl:hover:bg-gray-200 xl:dark:hover:bg-gray-900" />
          <h2 className="font-bold">{coinNetwork} </h2>
        </header>
        {walletAddress && (
          <div className="flex w-full gap-4">
            <button
              type="button"
              className="flex w-full max-w-[200px] items-center justify-between gap-3 truncate rounded-[0.625rem] border border-black/20 p-1.5 px-2.5 text-sm font-medium hover:bg-black/10 dark:border-white/50 dark:hover:bg-white/5"
              onClick={() => copy(walletAddress?.address)}
            >
              <span className="overflow-hidden">
                {truncateTransactionId(walletAddress.address, 6)}
              </span>
              <Copy size={16} className="shrink-0 text-black/50 dark:text-white/50" />
            </button>

            <div className="relative">
              <button
                type="button"
                ref={triggerRef}
                className="flex shrink-0 items-center gap-3 rounded-[0.625rem] border border-black/20 p-1.5 px-2.5 text-sm font-medium dark:border-white/50"
              >
                {selectedNetwork?.toUpperCase()}{' '}
                {networkOptions?.length > 1 && (
                  <FaCaretDown className="text-black/50 dark:text-white/50" />
                )}
              </button>
              {open && (
                <div
                  ref={networkOptions?.length > 1 ? nodeRef : null}
                  className="primary-divide absolute left-0 top-[calc(100%+.25rem)] flex w-full flex-col divide-y overflow-hidden rounded-lg border border-primary-blue bg-[rgba(59,89,152,0.25)] shadow-md"
                >
                  {networkOptions.map((item) => (
                    <button
                      onClick={() => {
                        setSelectedNetwork(item.network);
                        setOpen(false);
                      }}
                      key={item.network}
                      type="button"
                      className={cn(
                        'text-medium w-full px-2 py-2 text-sm',
                        selectedNetwork === item.network
                          ? 'bg-primary-blue text-white'
                          : 'bg-[rgba(59,89,152)] text-white hover:bg-primary-sky xl:hover:bg-blue-600'
                      )}
                    >
                      {item.network?.toUpperCase()}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
        <WalletBalance
          rates={rates}
          user={user.user}
          selectedAsset={assetName?.toLowerCase() as CoinType}
        />
        {pathname === NAIRA_DEPOSIT_PATH_NAME && (
          <div className="overflow-x-hidden">
            {/* <TradeActions defaultAsset={assetName?.toLowerCase() as CoinType} /> */}

            <NairaTopUpAmount
              onClose={() => router.push(PATHS.dashboard)}
              onContinue={(response) => {
                setTopUpDetails(response);
                seOpenTopUpDetailsModal(true);
              }}
            />
          </div>
        )}

        {openTopUpDetailsModal && (
          <Modal
            open={openTopUpDetailsModal}
            onClose={() => seOpenTopUpDetailsModal(false)}
            className="sm:max-w-[50%]"
            isNotCloseOnClickOutside
          >
            <NairaTopUpDetails topUpDetails={topUpDetails as NairaTopUpData} />
          </Modal>
        )}
      </div>
    );

  return (
    <div className="text-sm">
      <p className="text-center">Error getting wallet address</p>
      <p className="text-center">
        {getApiError(walletAddressError)} || {getApiError(RatesError)}
      </p>
    </div>
  );
}
