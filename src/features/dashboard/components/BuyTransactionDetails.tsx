import StatusModal from '@/components/StatusModal';
import { Button } from '@/components/ui/button';
import { QUERY_KEYS } from '@/constants/queryKeys';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { getCoinDetails } from '@/lib/helpers/getCoinDetails';
import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { FiArrowUp } from 'react-icons/fi';
import { useBuyAssetMutation } from '../hooks/queries';

interface BuyDetailsProps {
  onClose: () => void;
  buyDetails: ConfirmTransactionData & {
    // network: AssetNetworkValue;
    coin: CoinType;
  };
}

export default function BuyDetails({ buyDetails, onClose }: BuyDetailsProps) {
  const coinDetails = getCoinDetails(buyDetails.coin);
  const [showSuccess, setShowSuccess] = useState(false);
  const { mutate: buyAsset, isPending: isBuyAssetPending } = useBuyAssetMutation();
  const { alertApiError } = useHandleApiError();
  const queryClient = useQueryClient();

  const handleBuyAsset = () => {
    buyAsset(
      {
        currency: buyDetails.coin,
        amount: buyDetails.amount,
      },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.getWalletBalances] });
          queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.getTransactions] });
          queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.getUser] });
          setShowSuccess(true);
        },
        onError: alertApiError,
      }
    );
  };

  return (
    <div className="space-y-2">
      <div className="rounded-10 primary-border border p-3">
        <div className="relative w-fit space-y-1">
          <coinDetails.CoinLogo />
          <div className="absolute -bottom-1 right-0 rounded-full border-[2.5px] border-white bg-white text-[8px]">
            <FiArrowUp className="rounded-full bg-white text-[#626D7D]" />
          </div>
        </div>
        <p className="pt-3 text-sm text-grey-3">
          Buy {buyDetails.coin.toUpperCase()} ({coinDetails.coinNetwork})
        </p>
        <p className="text-sm font-bold leading-6">
          {buyDetails.amount} {buyDetails.coin.toUpperCase()}
        </p>
      </div>

      <ul className="space-y-2 pb-2 sm:pb-0">
        <li>
          <p className="text-sm text-grey-3">Amount in USD</p>
          <p className="text-sm font-semibold leading-6 text-[#0808087f] dark:text-white/50">
            ${buyDetails.amountUSD}
          </p>
        </li>
        <li>
          <p className="text-sm text-grey-3">Rate (NGN/$)</p>
          <p className="text-sm font-semibold leading-6 text-[#0808087f] dark:text-white/50">
            ₦{Number(buyDetails?.rate || 0).toLocaleString()}
          </p>
        </li>
      </ul>

      <div className="primary-border border-t pt-4 sm:border-t-0 sm:pt-0">
        <p className="text-sm text-grey-3">You are paying</p>
        <p className="text-2xl font-bold text-[#0808087f] dark:text-white/50">
          NGN {buyDetails.amountNGN.toLocaleString()}
        </p>
      </div>
      <div className="flex justify-end gap-2.5">
        <Button
          onClick={onClose}
          variant="off-white"
          className="mt-5 hidden w-full dark:bg-[#171717] dark:text-white/70 dark:hover:bg-[#171717]/80 sm:block sm:w-[10.063rem]"
        >
          Cancel
        </Button>
        <Button
          onClick={handleBuyAsset}
          className="mt-5 block w-full dark:text-white/70 sm:w-[10.063rem]"
          isLoading={isBuyAssetPending}
        >
          Confirm
        </Button>
      </div>
      <StatusModal
        type="success"
        open={showSuccess}
        title="Success"
        onClose={onClose}
        description={`${buyDetails.amount} ${buyDetails.currency?.toUpperCase()} has been sent to your wallet.\nSuccessfully`}
      />
    </div>
  );
}
