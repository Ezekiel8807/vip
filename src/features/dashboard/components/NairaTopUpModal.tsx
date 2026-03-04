'use client';

import { useState } from 'react';
import Modal from '@/components/Modal';
import { useRouter } from 'nextjs-toploader/app';
import { PATHS } from '@/constants/paths';
import TradeModalWrapper from './TradeModalWrapper';
import UpgradeYourAccount from './UpgradeYourAccount';
import NairaTopUpAmount from './NairaTopUpAmount';
import NairaTopUpDetails from './NairaTopUpDetails';

interface NairaTopUpModalProps {
  open: boolean;
  onClose: () => void;
}

const steps = {
  nairaTopUp: { title: 'Naira TopUp', value: 'nairaTopUp' },
  nairaTopUpDetails: { title: 'Naira TopUp', value: 'nairaTopUpDetails' },
} as const;

type StepKey = keyof typeof steps;
type Step = (typeof steps)[StepKey];

export default function NairaTopUpModal({ open, onClose }: NairaTopUpModalProps) {
  const [activeStep, setActiveStep] = useState<Step>(steps.nairaTopUp);
  const [previousSteps, setPreviousSteps] = useState<Step[]>([]);
  const [showKycModal, setShowKycModal] = useState<boolean>(false);
  const [topUpDetails, setTopUpDetails] = useState<NairaTopUpData>();
  const router = useRouter();

  const handleClose = () => {
    setActiveStep(steps.nairaTopUp);
    setPreviousSteps([]);
    onClose();
  };

  const handleSetStep = (step: Step) => {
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

  return (
    <TradeModalWrapper
      onGoBack={handleGoBack}
      title={activeStep.title}
      open={open}
      onClose={onClose}
    >
      {/* {activeStep.value === steps.options.value && (
        <TradingOptions
          onClose={onClose}
          onContinue={() => handleSetStep(steps.nairaTopUp)}
          setShowKycModal={setShowKycModal}
        />
      )} */}
      {activeStep.value === steps.nairaTopUp.value && (
        <NairaTopUpAmount
          onClose={onClose}
          onContinue={(response) => {
            setTopUpDetails(response);
            handleSetStep(steps.nairaTopUpDetails);
          }}
        />
      )}

      {activeStep.value === steps.nairaTopUpDetails.value && (
        <NairaTopUpDetails topUpDetails={topUpDetails as NairaTopUpData} />
      )}
      <Modal open={showKycModal} onClose={() => setShowKycModal(false)}>
        <UpgradeYourAccount
          featureName="naira wallet top up"
          onContinue={() => {
            router.push(PATHS.kycVerification.index);
            setShowKycModal(false);
          }}
        />
      </Modal>
    </TradeModalWrapper>
  );
}
