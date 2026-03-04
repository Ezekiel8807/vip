'use client';

import { useEffect, useState } from 'react';
import TradeModalWrapper from './TradeModalWrapper';
import SelectAsset from './SelectAsset';
import WalletAddress from './WalletAddress';

interface DepositModalProps {
  open: boolean;
  onClose: () => void;
  defaultAsset?: CoinType;
}

const depositStep = { one: 'Select asset', two: 'Deposit coin' } as const;

export default function DepositModal({ open, onClose, defaultAsset }: DepositModalProps) {
  const [selectedAsset, setSelectedAsset] = useState<CoinType | null>(null);
  const [activeStep, setActiveStep] = useState<string>(depositStep.one);

  useEffect(() => {
    if (defaultAsset) {
      setSelectedAsset(defaultAsset);
      setActiveStep(depositStep.two);
    }
  }, [defaultAsset]);

  const handleClose = () => {
    setActiveStep(defaultAsset ? depositStep.two : depositStep.one);
    setSelectedAsset(null);
    onClose();
  };

  const handleGoBack = () => {
    if (activeStep === depositStep.two) {
      setActiveStep(depositStep.one);
      setSelectedAsset(null);
    } else {
      handleClose();
    }
  };

  return (
    <TradeModalWrapper title={activeStep} open={open} onClose={handleClose} onGoBack={handleGoBack}>
      {activeStep === depositStep.one && (
        <SelectAsset
          selectAssetTo="deposit"
          selectedAsset={selectedAsset}
          setSelectedAsset={(asset) => setSelectedAsset(asset)}
          onContinue={() => setActiveStep(depositStep.two)}
          type="deposit"
          showNaira
        />
      )}
      {activeStep === depositStep.two && (
        <WalletAddress defaultAssetValue={selectedAsset} type="deposit" />
      )}
    </TradeModalWrapper>
  );
}
