'use client';

import Modal from '@/components/Modal';
import StatusModal from '@/components/StatusModal';
import { PATHS } from '@/constants/paths';
import { QUERY_KEYS } from '@/constants/queryKeys';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { truncateTransactionId } from '@/lib/helpers/truncateTransactionId';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import {
  useExternalWalletWithdrawalMutation,
  useInternalAssetTransferMutation,
  useSellAssetMutation,
} from '../hooks/queries';
import SelectAsset from './SelectAsset';
import SelectBankDestination from './SelectBankDestination';
import SelectWithdrawalType from './SelectWithdrawalType';
import SelectWithdrawalWallet from './SelectWithdrawalWallet';
import TradeModalWrapper from './TradeModalWrapper';
import VerifyTransaction from './VerifyTransaction';
import WithdrawalTransactionDetails from './WithdrawalTransactionDetails.tsx';
import WithdrawalTransactionSummary from './TransactionSummary';

type WithdrawalType = 'external' | 'username' | 'default-bank';
type Step =
  | 'Withdraw To'
  | 'Asset to withdraw'
  | 'Withdraw'
  | 'Select Bank Destination'
  | 'Review'
  | 'Transaction Summary'
  | 'Verify Transaction'
  | 'Otp Confirmation';

const STEPS: Step[] = [
  'Withdraw To',
  'Asset to withdraw',
  'Withdraw',
  'Select Bank Destination',
  'Review',
  'Transaction Summary',
  'Verify Transaction',
  'Otp Confirmation',
];

interface WithdrawModalProps {
  open: boolean;
  onClose: () => void;
  // defaultAsset?: CoinType;
}

interface ApiError extends Error {
  response: {
    data: {
      message: string;
      statusCode?: number;
    };
  };
}

export default function WithdrawModal({ open, onClose }: WithdrawModalProps) {
  const router = useRouter();
  const [showRedirectModal, setShowRedirectModal] = useState(false);
  const [step, setStep] = useState<Step[]>([STEPS[0]]);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);
  const [withdrawalDetails, setWithdrawalDetails] = useState<
    ConfirmTransactionData & {
      network: AssetNetworkValue;
      coin: CoinType;
      address?: string;
      username?: string;
      recipientFullname?: string;
      gasFee?: GasFee;
      total?: number;
      transferNote?: string;
    }
  >();
  const [selectedWithdrawalType, setSelectedWithdrawalType] = useState<WithdrawalType | null>(null);
  const [selectedAsset, setSelectedAsset] = useState<CoinType | null>(null);
  const [showEnterPinModal, setShowEnterPinModal] = useState(false);

  const { mutate: confirmWithdrawal, isPending: isConfirmWithdrawalPending } =
    useExternalWalletWithdrawalMutation();
  const { mutate: internalAssetTransfer, isPending: isInternalAssetTransferPending } =
    useInternalAssetTransferMutation();
  const { mutate: sellAsset, isPending: isSellAssetPending } = useSellAssetMutation();
  const queryClient = useQueryClient();

  const handleClose = () => {
    setStep([STEPS[0]]);
    onClose();
    setShowSuccess(false);
    setWithdrawalDetails(undefined);
    setSelectedWithdrawalType(null);
    setSelectedAsset(null);
  };

  const currentStep = step[step.length - 1];
  const handleGoBack = () => {
    if (step[step.length - 1] === STEPS[0]) {
      handleClose();
    } else {
      const stepsCopy = [...step];
      stepsCopy.pop();
      setStep(stepsCopy);
    }
  };

  const handleSetStep = (value: Step) => {
    setStep([...step, value]);
  };

  const { alertApiError } = useHandleApiError();

  const handleWithdraw = (pin: string, otp: string) => {
    if (!withdrawalDetails) return;

    const { network, coin, address, amount, username, transferNote } = withdrawalDetails;

    if (selectedWithdrawalType === 'external') {
      confirmWithdrawal(
        {
          currency: coin,
          amount,
          network,
          address,
          pin,
          otp,
        },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.getWalletBalances] });
            queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.getTransactions] });
            queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.getUser] });
            // setShowSuccess(true);
            setShowEnterPinModal(false);
            handleSetStep('Transaction Summary');
          },
          onError: (error) => {
            const apiError = error as ApiError;
            if (apiError?.response.data.message.includes('do not have a transaction PIN')) {
              setShowRedirectModal(true);
            } else {
              alertApiError(error);
            }
          },
        }
      );
    } else {
      internalAssetTransfer(
        {
          username: username || '',
          currency: coin,
          amount,
          pin,
          otp,
          transferNote: transferNote || '',
        },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.getWalletBalances] });
            queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.getTransactions] });
            queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.getUser] });
            // setShowSuccess(true);
            setShowEnterPinModal(false);
            handleSetStep('Transaction Summary');
          },
          onError: (error) => {
            const apiError = error as ApiError;
            if (apiError?.response.data.message.includes('do not have a transaction PIN')) {
              setShowRedirectModal(true);
            } else {
              alertApiError(error);
            }
          },
        }
      );
    }
  };

  const handleSellAsset = (pin: string, otp: string) => {
    if (!withdrawalDetails) return;
    sellAsset(
      { currency: withdrawalDetails.coin, amount: Number(withdrawalDetails.amount), pin, otp },
      {
        onSuccess: () => setShowSuccess(true),
        onError: alertApiError,
      }
    );
  };

  const titleToDisplay = (() => {
    if (
      (selectedWithdrawalType === 'external' || selectedWithdrawalType === 'username') &&
      currentStep === 'Review'
    ) {
      return 'Review Transaction';
    }
    if (
      (selectedWithdrawalType === 'external' || selectedWithdrawalType === 'username') &&
      currentStep === 'Transaction Summary'
    ) {
      return 'Transaction Summary';
    }

    if (selectedWithdrawalType === 'external') {
      return 'Withdraw To External Wallet';
    }
    if (selectedWithdrawalType === 'username') {
      return 'Withdraw Via Username';
    }

    return 'Withdraw';
  })();

  return (
    <TradeModalWrapper
      className={currentStep === 'Verify Transaction' ? 'sm:max-w-[28.125rem]' : ''}
      title={titleToDisplay}
      open={open}
      onClose={handleClose}
      onGoBack={handleGoBack}
    >
      {currentStep === 'Withdraw To' && (
        <SelectWithdrawalType
          selectedWithdrawalType={selectedWithdrawalType}
          setSelectedWithdrawalType={setSelectedWithdrawalType}
          onClose={handleClose}
          onConfirm={() => {
            handleSetStep('Asset to withdraw');
          }}
        />
      )}
      {currentStep === 'Asset to withdraw' && (
        <SelectAsset
          selectedAsset={selectedAsset}
          setSelectedAsset={(asset) => setSelectedAsset(asset)}
          onContinue={() => handleSetStep('Withdraw')}
          selectAssetTo="withdraw"
          type="sell"
        />
      )}
      {currentStep === 'Withdraw' && selectedWithdrawalType && (
        <SelectWithdrawalWallet
          type={selectedWithdrawalType}
          defaultAsset={selectedAsset ?? undefined}
          onClose={handleClose}
          onConfirm={(transactionDetails) => {
            setWithdrawalDetails(transactionDetails);
            if (selectedWithdrawalType === 'default-bank') {
              handleSetStep('Select Bank Destination');
            } else {
              handleSetStep('Review');
            }
          }}
        />
      )}
      {currentStep === 'Select Bank Destination' && (
        <SelectBankDestination onClose={handleClose} onContinue={() => handleSetStep('Review')} />
      )}
      {currentStep === 'Review' && withdrawalDetails && (
        <WithdrawalTransactionDetails
          onClose={handleClose}
          onConfirm={() => setShowEnterPinModal(true)}
          withdrawalDetails={withdrawalDetails}
          selectedWithdrawalType={selectedWithdrawalType}
        />
      )}

      {currentStep === 'Transaction Summary' && withdrawalDetails && (
        <WithdrawalTransactionSummary
          withdrawalDetails={withdrawalDetails}
          selectedWithdrawalType={selectedWithdrawalType}
        />
      )}
      <Modal
        open={showEnterPinModal}
        onClose={() => setShowEnterPinModal(false)}
        className="sm:px-2 xl:max-w-xl"
        isNotCloseOnClickOutside
      >
        <VerifyTransaction
          title="Authorize transaction"
          onClose={handleClose}
          onConfirm={(pin, otp) => {
            if (selectedWithdrawalType === 'default-bank') {
              handleSellAsset(pin, otp);
            } else {
              handleWithdraw(pin, otp);
            }
          }}
          isLoading={
            isConfirmWithdrawalPending || isSellAssetPending || isInternalAssetTransferPending
          }
        />
      </Modal>

      <Modal
        open={showRedirectModal}
        onClose={() => setShowRedirectModal(false)}
        className="bottom-1/2 max-w-sm rounded-b-[36px] px-4 py-4 sm:max-w-sm sm:rounded-b-2xl"
      >
        <div className="flex flex-col items-center justify-center text-sm">
          <p className="mt-10 pb-8 text-center">
            You do not have a transaction pin. Please click the button below to create your pin.
          </p>

          <button
            className="rounded-md bg-primary-blue px-4 py-2 text-white hover:bg-primary-blue/90"
            type="button"
            onClick={() => router.push(PATHS.changePin)}
          >
            Create pin
          </button>
        </div>
      </Modal>

      <StatusModal
        type="success"
        open={showSuccess}
        title="Success"
        onClose={handleClose}
        description={`Withdrawal Successful.\nYou have successfully withdrawn ${withdrawalDetails?.amount} ${withdrawalDetails?.coin?.toUpperCase()} to\n ${truncateTransactionId(withdrawalDetails?.address || '')}`}
      />
    </TradeModalWrapper>
  );
}
