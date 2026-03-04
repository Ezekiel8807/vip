import StatusModal from '@/components/StatusModal';
import { QUERY_KEYS } from '@/constants/queryKeys';
import { useToast } from '@/hooks/use-toast';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { useUser } from '@/providers/UserProvider';
import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useSellAssetMutation } from '../hooks/queries';
import SelectAsset from './SelectAsset';
import SelectBankDestination from './SelectBankDestination';
import SelectWalletType from './SelectWalletType';
import SellFromBonusPayWallet from './SellFromBonusPayWallet';
import TradeModalWrapper from './TradeModalWrapper';
import VerifyTransaction from './VerifyTransaction';
import WalletAddress from './WalletAddress';

interface SellModalProps {
  open: boolean;
  onClose: () => void;
  // defaultAsset?: CoinType;
}

const sellSteps = {
  selectAsset: { title: 'Select Asset', value: 'selectAsset' },
  selectWalletType: { title: 'Sell', value: 'selectWalletType' },
  internalWallet: { title: 'Sell', value: 'internalWallet' },
  verifyInternalWalletTransaction: {
    title: 'Verify Transaction',
    value: 'verifyInternalWalletTransaction',
  },
  bankDestination: { title: 'Select Bank Destination', value: 'bankDestination' },
  walletAddress: { title: 'Sell from external wallet', value: 'walletAddress' },
} as const;

type SellStepKey = keyof typeof sellSteps;
type SellStep = (typeof sellSteps)[SellStepKey];

export default function SellModal({ open, onClose }: SellModalProps) {
  // const router = useRouter();
  const { user } = useUser();
  const [activeStep, setActiveStep] = useState<SellStep>(sellSteps.selectWalletType);
  const [title, setTitle] = useState<string>('Sell');
  const [previousSteps, setPreviousSteps] = useState<SellStep[]>([]);
  const [selectedAsset, setSelectedAsset] = useState<CoinType | null>(null);
  const [selectedWalletType, setSelectedWalletType] = useState<WalletType | null>(null);
  const [showInternalSellSuccess, setShowInternalSellSuccess] = useState<boolean>(false);
  const [internalSellAmount, setInternalSellAmount] = useState<string>('');
  // const [showKyc3RequiredFor, setShowKyc3RequiredFor] = useState<string | null>(null);
  // const [showKycPendingModal, setShowKycPendingModal] = useState<boolean>(false);
  const { mutate: sellAsset, isPending: isSellAssetPending } = useSellAssetMutation();
  const { alertApiError } = useHandleApiError();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // useEffect(() => {
  //   if (defaultAsset) {
  //     setSelectedAsset(defaultAsset);
  //     setActiveStep(sellSteps.selectWalletType);
  //   }
  // }, [defaultAsset]);

  const handleClose = () => {
    // setActiveStep(defaultAsset ? sellSteps.selectWalletType : sellSteps.selectAsset);
    setTitle('Sell');
    setActiveStep(sellSteps.selectWalletType);
    setSelectedWalletType(null);
    setPreviousSteps([]);
    setSelectedAsset(null);
    setInternalSellAmount('');
    // setShowKyc3RequiredFor(null);
    setShowInternalSellSuccess(false);
    onClose();
  };

  const handleSetStep = (step: SellStep) => {
    setPreviousSteps((prev) => [...prev, activeStep]);
    setActiveStep(step);
  };

  const handleGoBack = () => {
    const lastStep = previousSteps.pop();
    if (!lastStep) {
      handleClose();
    } else {
      setActiveStep(lastStep);
    }
  };

  const handleSellAsset = (pin: string, otp: string) => {
    if (!selectedAsset) return;
    sellAsset(
      { currency: selectedAsset, amount: Number(internalSellAmount), pin, otp },
      {
        onSuccess: () => {
          setShowInternalSellSuccess(true);
          queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.getWalletBalances] });
          queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.getTransactions] });
          queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.getUser] });
        },
        onError: alertApiError,
      }
    );
  };

  const handleSellWalletType = () => {
    if (!user) {
      toast({
        title: 'Failed to retrieve KYC status',
        description: 'Please try again later',
      });
      return;
    }
    if (selectedWalletType === 'external') {
      setTitle('Sell from external wallet');
      handleSetStep(sellSteps.bankDestination);
      return;
    }

    // if (selectedWalletType === 'internal' && user?.user.level3VerificationStatus !== 'verified') {
    //   setShowKyc3RequiredFor('BonusPay Wallet');
    //   return;
    // }
    // if (user?.user.level3VerificationStatus === 'pending') {
    //   setShowKycPendingModal(true);
    //   return;
    // }

    setTitle('Sell from Bpayex wallet');
    handleSetStep(sellSteps.bankDestination);
  };

  return (
    <TradeModalWrapper
      // title={activeStep.title}
      title={title}
      open={open}
      onClose={handleClose}
      onGoBack={handleGoBack}
      className={
        activeStep.value === sellSteps.verifyInternalWalletTransaction.value
          ? 'sm:max-w-[28.125rem]'
          : ''
      }
    >
      {activeStep.value === sellSteps.selectWalletType.value && (
        <SelectWalletType
          selectedWalletType={selectedWalletType}
          setSelectedWalletType={setSelectedWalletType}
          onConfirm={handleSellWalletType}
          onClose={handleClose}
        />
      )}
      {activeStep.value === sellSteps.bankDestination.value && (
        <SelectBankDestination
          onContinue={() => handleSetStep(sellSteps.selectAsset)}
          onClose={handleClose}
        />
      )}

      {activeStep.value === sellSteps.selectAsset.value && (
        <SelectAsset
          selectAssetTo="sell"
          selectedAsset={selectedAsset}
          setSelectedAsset={(asset) => setSelectedAsset(asset)}
          onContinue={() =>
            handleSetStep(
              selectedWalletType === 'internal' ? sellSteps.internalWallet : sellSteps.walletAddress
            )
          }
          type="sell"
        />
      )}

      {activeStep.value === sellSteps.internalWallet.value && selectedAsset && (
        <SellFromBonusPayWallet
          defaultAssetValue={selectedAsset}
          onClose={handleClose}
          onConfirm={() => handleSetStep(sellSteps.verifyInternalWalletTransaction)}
          setInternalSellAmount={setInternalSellAmount}
        />
      )}
      {activeStep.value === sellSteps.verifyInternalWalletTransaction.value && (
        <VerifyTransaction
          title="Sale"
          onConfirm={handleSellAsset}
          onClose={handleClose}
          isLoading={isSellAssetPending}
        />
      )}

      {activeStep.value === sellSteps.walletAddress.value && (
        <WalletAddress defaultAssetValue={selectedAsset} type="sell" />
      )}

      {/* <Modal open={Boolean(showKyc3RequiredFor)} onClose={() => setShowKyc3RequiredFor(null)}>
        <UpgradeYourAccount
          featureName={showKyc3RequiredFor || ''}
          onContinue={() => {
            router.push(PATHS.kycVerification.index);
            setShowKyc3RequiredFor(null);
          }}
        />
      </Modal> */}

      {/* <KycPendingModal
        showKycPendingModal={showKycPendingModal}
        setShowKycPendingModal={setShowKycPendingModal}
      /> */}

      <StatusModal
        type="success"
        open={showInternalSellSuccess}
        title="Success"
        onClose={handleClose}
        description={`Sale Successful.\nYou have successfully sold ${Number(
          internalSellAmount
        )?.toLocaleString(undefined, {
          maximumFractionDigits: 2,
        })} ${selectedAsset?.toUpperCase()} `}
      />
    </TradeModalWrapper>
  );
}
