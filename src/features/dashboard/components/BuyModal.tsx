'use client';

import { useEffect, useMemo, useState } from 'react';
import TradeModalWrapper from './TradeModalWrapper';
import SelectAsset from './SelectAsset';
import BuyAmount from './BuyAmount';
import BuyTransactionDetails from './BuyTransactionDetails';

interface BuyModalProps {
  open: boolean;
  onClose: () => void;
  defaultAsset?: CoinType;
}

export default function BuyModal({ open, onClose, defaultAsset }: BuyModalProps) {
  const [selectedAsset, setSelectedAsset] = useState<CoinType | null>(null);
  const [step, setStep] = useState<number>(1);
  const [buyDetails, setBuyDetails] = useState<
    // ConfirmTransactionData & { network: AssetNetworkValue; coin: CoinType }
    ConfirmTransactionData & { coin: CoinType }
  >();

  useEffect(() => {
    if (defaultAsset) {
      setSelectedAsset(defaultAsset);
      setStep(2);
    }
  }, [defaultAsset]);

  const handleClose = () => {
    setStep(1);
    setSelectedAsset(null);
    onClose();
  };

  const handleGoBack = () => {
    if (step === 1) {
      handleClose();
    } else {
      setStep(step - 1);
    }
  };

  const modalTitle = useMemo(() => {
    if (step === 1) return 'Select Asset';
    if (step === 2) return 'Buy';
    return 'Transaction details';
  }, [step]);

  return (
    <TradeModalWrapper title={modalTitle} open={open} onClose={handleClose} onGoBack={handleGoBack}>
      {step === 1 && (
        <SelectAsset
          selectAssetTo="buy"
          selectedAsset={selectedAsset}
          setSelectedAsset={(asset) => setSelectedAsset(asset)}
          onContinue={() => setStep(2)}
          type="deposit"
        />
      )}
      {step === 2 && (
        <BuyAmount
          defaultAssetValue={selectedAsset}
          type="deposit"
          onConfirm={(transactionDetails) => {
            setBuyDetails(transactionDetails);
            setStep(3);
          }}
          onClose={handleClose}
        />
      )}
      {step === 3 && buyDetails && (
        <BuyTransactionDetails onClose={handleClose} buyDetails={buyDetails} />
      )}
    </TradeModalWrapper>
  );
}
