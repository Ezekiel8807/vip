import { Button } from '@/components/ui/button';
import { QUERY_KEYS } from '@/constants/queryKeys';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { getCoinDetails } from '@/lib/helpers/getCoinDetails';
import { useQueryClient } from '@tanstack/react-query';
import { ArrowDown } from 'lucide-react';
import { useState } from 'react';
import { useAcceptSwapQuoteMutation, useCreateSwapQuoteMutation } from '../hooks/queries';

interface SwapDetailsProps {
  swapQuote: SwapQuote;
  onSuccess: () => void;
  countDown: number;
  setCountDown: (countDown: number) => void;
  setSwapQuote: (swapQuote: SwapQuote) => void;
}

export default function SwapDetails({
  swapQuote,
  onSuccess,
  countDown,
  setCountDown,
  setSwapQuote,
}: SwapDetailsProps) {
  const { CoinLogo: SenderWalletLogo } = getCoinDetails(swapQuote.source);
  const { CoinLogo: ReceiverWalletLogo } = getCoinDetails(swapQuote.target);
  const { mutate: acceptSwapQuote, isPending: isAcceptingSwapQuote } = useAcceptSwapQuoteMutation();
  const { alertApiError } = useHandleApiError();
  const { mutate: createSwapQuote, isPending: isCreatingSwapQuote } = useCreateSwapQuoteMutation();
  const [swapQuoteLocal, setSwapQuoteLocal] = useState<SwapQuote>(swapQuote);
  const queryClient = useQueryClient();

  const handleAcceptSwapQuote = () => {
    const { quoteId, rate, source, target, amount, amountReceived } = swapQuoteLocal;
    acceptSwapQuote(
      { quoteId, rate, source, target, amount, amountReceived },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.getWalletBalances] });
          queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.getTransactions] });
          queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.getUser] });
          onSuccess();
        },
        onError: alertApiError,
      }
    );
  };

  const handleCreateSwapQuote = () => {
    createSwapQuote(
      {
        source: swapQuoteLocal.source,
        target: swapQuoteLocal.target,
        amount: swapQuoteLocal.amount,
      },
      {
        onSuccess: (response) => {
          setSwapQuote(response.data);
          setSwapQuoteLocal(response.data);
          setCountDown(5);
        },
        onError: alertApiError,
      }
    );
  };

  return (
    <div>
      <header className="font-bold">Transaction details</header>

      <div className="mt-8 w-fit space-y-5">
        <div className="flex items-center gap-2.5">
          <SenderWalletLogo />
          <div className="font-semibold">
            {swapQuoteLocal.amount} {swapQuoteLocal.source?.toUpperCase()}
          </div>
        </div>
        <ArrowDown className="mx-auto" />
        <div className="flex items-center gap-2.5">
          <ReceiverWalletLogo />
          <div className="font-semibold">
            {swapQuoteLocal.amountReceived} {swapQuoteLocal.target?.toUpperCase()}
          </div>
        </div>
      </div>
      <div className="mt-8 space-y-5 border-b pb-5">
        <div>
          <p className="text-sm text-grey-3">Rate</p>
          <p className="text-sm font-semibold">
            {swapQuoteLocal.rate} {swapQuoteLocal.source?.toUpperCase()}/
            {swapQuoteLocal.target?.toUpperCase()}
          </p>
        </div>
        {/* <div>
          <p className="text-sm text-grey-3">Network Fee:</p>
          <p className="text-sm font-semibold">0.00 {swapQuoteLocal.source?.toUpperCase()}</p>
        </div> */}
      </div>
      <div className="pt-5">
        <p className="text-sm text-grey-3">Total Amount</p>
        <p className="text-xl font-bold">
          {swapQuoteLocal.amount} {swapQuoteLocal.source?.toUpperCase()}
        </p>
      </div>
      {countDown > 0 ? (
        <Button
          onClick={handleAcceptSwapQuote}
          isLoading={isAcceptingSwapQuote}
          type="button"
          className="mx-auto mt-8 block w-full max-w-[23.25rem] tabular-nums"
          disabled={isAcceptingSwapQuote}
        >
          Confirm in {`(0:${countDown.toString().padStart(2, '0')}s)`}
        </Button>
      ) : (
        <Button
          onClick={handleCreateSwapQuote}
          isLoading={isCreatingSwapQuote}
          type="button"
          className="mx-auto mt-8 block w-full max-w-[23.25rem]"
          disabled={isCreatingSwapQuote}
        >
          Regenerate Quote
        </Button>
      )}
    </div>
  );
}
