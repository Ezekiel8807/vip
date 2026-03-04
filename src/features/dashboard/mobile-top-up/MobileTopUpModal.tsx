'use client';

import { MobileTopUpType, Step, LocalTopUpDetails, GlobalTopUpDetails } from '@/lib/types';
import { useState } from 'react';
import TradeModalWrapper from '../components/TradeModalWrapper';
import SelectMobileTopUpType from './SelectMobileTopUpType';
import MobileTopUpDetails from './TopUpDetails';
import LocalTopUp from './LocalTopUp';
import GlobalTopUp from './GlobalTopUp';
import GlobalTopUpDetail from './GlobalTopUpDetails';

const STEP_MAP: Record<MobileTopUpType, Step> = {
  [MobileTopUpType.Local]: Step.Local,
  [MobileTopUpType.Global]: Step.Global,
};

interface MobileTopUpModalProps {
  open: boolean;
  onClose: () => void;
}

export default function MobileTopUpModal({ open, onClose }: MobileTopUpModalProps) {
  const [step, setStep] = useState<Step[]>([Step.SelectType]);
  const [topUpDetails, setTopUpDetails] = useState<LocalTopUpDetails>();
  const [globalTopUpDetails, setGlobalTopUpDetails] = useState<GlobalTopUpDetails>();
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [selectedMobileTopUpType, setSelectedMobileTopUpType] = useState<MobileTopUpType | null>(
    null
  );

  const currentStep = step[step.length - 1];

  const pushStep = (next: Step) => setStep((prev) => [...prev, next]);

  const handleClose = () => {
    setStep([Step.SelectType]);
    setTopUpDetails(undefined);
    onClose();
  };

  const handleGoBack = () => {
    if (step.length === 1) {
      handleClose();
    } else {
      setStep((prev) => prev.slice(0, -1));
    }
  };

  const handleTopUpTypeSelect = (type: MobileTopUpType) => {
    pushStep(STEP_MAP[type]);
  };

  const handleLocalContinue = (details: LocalTopUpDetails) => {
    setTopUpDetails(details);
    pushStep(Step.LocalTopUpDetails);
  };
  const handleGlobalContinue = (details: GlobalTopUpDetails) => {
    setGlobalTopUpDetails(details);
    pushStep(Step.GlobalTopUpDetails);
  };

  return (
    <TradeModalWrapper
      title="Mobile Top-up"
      open={open}
      onClose={handleClose}
      onGoBack={handleGoBack}
    >
      {currentStep === Step.SelectType && (
        <SelectMobileTopUpType
          setSelectedMobileTopUpType={setSelectedMobileTopUpType}
          onContinue={handleTopUpTypeSelect}
        />
      )}

      {currentStep === Step.Local && (
        <LocalTopUp title="Local Mobile Top-up" onContinue={handleLocalContinue} />
      )}
      {currentStep === Step.Global && (
        <GlobalTopUp title="Global Mobile Top-up" onContinue={handleGlobalContinue} />
      )}

      {currentStep === Step.LocalTopUpDetails && (
        <MobileTopUpDetails localTopUpDetails={topUpDetails} onClose={handleClose} />
      )}

      {currentStep === Step.GlobalTopUpDetails && (
        <GlobalTopUpDetail globalTopUpDetails={globalTopUpDetails} onClose={handleClose} />
      )}
    </TradeModalWrapper>
  );
}
