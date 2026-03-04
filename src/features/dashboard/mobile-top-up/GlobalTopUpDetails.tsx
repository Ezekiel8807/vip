'use client';

import Logo from '@/components/Logo';
import Modal from '@/components/Modal';
import StatusModal from '@/components/StatusModal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { API_ENDPOINTS } from '@/constants/apiEndpoints';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { axiosClient } from '@/lib/axiosClient';
import convertScientificToDecimal from '@/lib/helpers/convertScientificAmountToDecimal';
import { GlobalTopUpDetails } from '@/lib/types';
import { cn } from '@/lib/utils';
import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { useGetAssetDataQuery, useGetUsdAndNgnConversion } from '../hooks/queries';

interface TopUpDetailsProps {
  globalTopUpDetails?: GlobalTopUpDetails;
  onClose: () => void;
}

export default function GlobalTopUpDetail({ globalTopUpDetails, onClose }: TopUpDetailsProps) {
  const [showSuccess, setShowSuccess] = useState<boolean>(false);
  const [showEnterPinModal, setShowEnterPinModal] = useState<boolean>(false);
  const [pin, setPin] = useState<string>('');
  const { alertApiError, getApiError } = useHandleApiError();

  const shouldFetchRate = globalTopUpDetails?.currency.toLowerCase() !== 'ngn';
  const {
    data,
    isLoading: isConvertingToAsset,
    error: isConvertingToAssetError,
  } = useGetAssetDataQuery(
    globalTopUpDetails?.currency.toLowerCase() as CoinType,
    'buy',
    shouldFetchRate
  );

  const enableNgnConversion =
    globalTopUpDetails?.currency.toLowerCase() === 'ngn' && globalTopUpDetails.amount;
  const {
    data: usdNgnConversion,
    isLoading: isConvertingToNgn,
    error: isConvertingToNgnError,
  } = useGetUsdAndNgnConversion(globalTopUpDetails?.amount, 'USD', 'NGN', !!enableNgnConversion);

  // Asset equivalence to amount in USD
  const amount = Number(globalTopUpDetails?.amount);
  const assetEquivalenceToUsd =
    amount && data?.data.assetusdRate && data?.data.usdngnRate
      ? convertScientificToDecimal(amount / data.data.assetusdRate, data.data.precisionDecimals)
      : null;

  const { mutate, isPending, reset } = useMutation({
    mutationFn: async () => {
      await axiosClient.post(API_ENDPOINTS.buyGlobalMobileTopUp, { ...globalTopUpDetails, pin });
    },
    onSuccess: () => {
      setShowEnterPinModal(false);
      setShowSuccess(true);
      setPin('');
    },
    onError: alertApiError,
  });

  const pinNotAvailable = pin.length === 0;

  const handleSubmit = () => {
    if (pinNotAvailable) return;
    mutate();
  };

  const handleClose = () => {
    onClose();
    setShowSuccess(false);
  };

  const isLoading = isConvertingToAsset || isConvertingToNgn;
  const error = isConvertingToAssetError || isConvertingToNgnError;

  return (
    <div className="space-y-8 text-sm">
      <div className="space-y-8 text-sm">
        <Logo color="blue" />

        <div>
          <p className="font-semibold">Top-up of ${globalTopUpDetails?.amount.toLocaleString()}</p>
        </div>
        <div>
          <p className="font-medium opacity-80">To</p>
          <p className="font-semibold">{globalTopUpDetails?.phoneNumber}</p>
        </div>

        <div>
          <p className="font-medium opacity-80">For</p>
          <p className={cn('font-semibold', { 'text-red-500': error })}>
            {isLoading && 'Converting amount...'}
            {error && getApiError(isConvertingToAssetError || isConvertingToNgnError)}
            {globalTopUpDetails?.currency.toLowerCase() === 'ngn'
              ? usdNgnConversion?.data.convertedAmount.toLocaleString()
              : assetEquivalenceToUsd}{' '}
            {!error && !isLoading ? globalTopUpDetails?.currency.toUpperCase() : null}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <Button
          onClick={onClose}
          variant="off-white"
          className="mt-5 w-full dark:bg-[#171717] dark:text-white/70 dark:hover:bg-[#171717]/80"
          aria-label="Cancel top-up"
        >
          Cancel
        </Button>
        <Button
          onClick={() => setShowEnterPinModal(true)}
          className="w-full dark:text-white/70"
          disabled={isLoading || !!error}
          aria-label="Confirm top-up of"
        >
          Confirm
        </Button>
      </div>

      <Modal
        open={showEnterPinModal}
        onClose={() => {
          setShowEnterPinModal(false);
          setPin('');
          reset();
        }}
        className="sm:px-2 xl:max-w-xl"
        isNotCloseOnClickOutside
      >
        <div className="mx-auto">
          <p className="mb-8 font-semibold">Authorize</p>

          <div className="mx-auto w-full">
            <p className="mb-1 block max-w-[13.125rem] text-xs leading-6 text-grey-3">Enter pin</p>
            <Input value={pin} onChange={(e) => setPin(e.target.value)} type="password" />
          </div>

          <div className="mt-8">
            <Button
              type="button"
              className="w-full"
              onClick={handleSubmit}
              disabled={pinNotAvailable}
              isLoading={isPending}
              aria-label="Send and authorize top-up"
            >
              Send
            </Button>
          </div>
        </div>
      </Modal>

      <StatusModal
        type="success"
        open={showSuccess}
        title="Success"
        onClose={handleClose}
        description="Your top-up transaction was successful."
      />
    </div>
  );
}
