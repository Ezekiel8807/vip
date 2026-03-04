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
import { LocalTopUpDetails } from '@/lib/types';
import { cn } from '@/lib/utils';
import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { useGetAssetDataQuery } from '../hooks/queries';

interface TopUpDetailsProps {
  localTopUpDetails?: LocalTopUpDetails;
  onClose: () => void;
}

export default function MobileTopUpDetails({ localTopUpDetails, onClose }: TopUpDetailsProps) {
  const [showSuccess, setShowSuccess] = useState<boolean>(false);
  const [showEnterPinModal, setShowEnterPinModal] = useState<boolean>(false);
  const [pin, setPin] = useState<string>('');
  const { alertApiError, getApiError } = useHandleApiError();

  const shouldFetchRate = localTopUpDetails?.currency.toLowerCase() !== 'ngn';
  const { data, isLoading, error } = useGetAssetDataQuery(
    localTopUpDetails?.currency.toLowerCase() as CoinType,
    'buy',
    shouldFetchRate
  );

  // Asset equivalence to amount in NGN
  const assetEquivalence = () => {
    const amount = Number(localTopUpDetails?.amount);

    if (amount && data?.data.assetusdRate && data.data.usdngnRate) {
      const equivalence = amount / (data.data.assetusdRate * data.data.usdngnRate);

      return convertScientificToDecimal(equivalence, data.data.precisionDecimals);
    }

    return null;
  };

  const { mutate, isPending, reset } = useMutation({
    mutationFn: async () => {
      await axiosClient.post(API_ENDPOINTS.buyLocalMobileTopUp, { ...localTopUpDetails, pin });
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

  const removeFirstZero = localTopUpDetails?.phone.slice(1);
  const phone = `+234 ${removeFirstZero?.slice(0, 3)} ${removeFirstZero?.slice(3, 6)} ${removeFirstZero?.slice(6)}`;

  return (
    <div className="space-y-8 text-sm">
      <div className="space-y-8 text-sm">
        <Logo color="blue" />

        <div>
          <p className="font-semibold">
            Purchase of ₦{localTopUpDetails?.amount.toLocaleString()} {localTopUpDetails?.type}
          </p>
        </div>
        <div>
          <p className="font-medium opacity-80">To</p>
          <p className="font-semibold">{phone}</p>
        </div>

        <div>
          <p className="font-medium opacity-80">For</p>
          <p className={cn('font-semibold', { 'text-red-500': error })}>
            {localTopUpDetails?.currency !== 'ngn' && isLoading ? 'Loading...' : ''}
            {localTopUpDetails?.currency !== 'ngn' && error ? getApiError(error) : ''}
            {localTopUpDetails?.currency.toLowerCase() === 'ngn'
              ? localTopUpDetails?.amount.toLocaleString()
              : assetEquivalence()}{' '}
            {!error && !isLoading ? localTopUpDetails?.currency.toUpperCase() : null}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <Button
          onClick={onClose}
          variant="off-white"
          className="mt-5 w-full dark:bg-[#171717] dark:text-white/70 dark:hover:bg-[#171717]/80"
        >
          Cancel
        </Button>
        <Button
          onClick={() => setShowEnterPinModal(true)}
          className="w-full dark:text-white/70"
          disabled={isLoading || !!error}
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
            <p className="max-w-[13.125rem] text-xs leading-6 text-grey-3">Enter pin</p>
            <Input value={pin} onChange={(e) => setPin(e.target.value)} type="password" />
          </div>

          <div className="mt-8">
            <Button
              type="button"
              className="w-full"
              onClick={handleSubmit}
              disabled={pinNotAvailable}
              isLoading={isPending}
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
        description={`You've Sent ${localTopUpDetails?.type === 'data' ? localTopUpDetails?.variation_code : Number(localTopUpDetails?.amount ?? 0).toLocaleString()} ${localTopUpDetails?.type === 'airtime' ? 'airtime' : 'data'} to ${localTopUpDetails?.phone}.\nYou should receive ${localTopUpDetails?.type === 'data' ? localTopUpDetails?.variation_code : Number(localTopUpDetails?.amount ?? 0).toLocaleString()} on your phone shortly.`}
      />
    </div>
  );
}
