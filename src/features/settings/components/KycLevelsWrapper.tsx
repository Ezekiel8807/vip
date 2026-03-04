'use client';

import { Button } from '@/components/ui/button';
import { PATHS } from '@/constants/paths';
import { useUser } from '@/providers/UserProvider';
import { motion } from 'framer-motion';
import { redirect, usePathname } from 'next/navigation';
import React, { useState } from 'react';
import { FaExclamation } from 'react-icons/fa';
import SkeletonPlaceholder from './SkeletonPlaceholder';

type Step = 'KYC 3 Instruction' | 'KYC 3 Form';

const STEPS: Step[] = ['KYC 3 Instruction', 'KYC 3 Form'];

export default function KycLevelsWrapper({ children }: { children: React.ReactNode }) {
  const { user } = useUser();
  const [step, setStep] = useState<Step[]>([STEPS[0]]);
  const pathname = usePathname();

  if (!user) return <SkeletonPlaceholder />;

  if (user?.user.level2VerificationStatus !== 'verified') {
    redirect(PATHS.kycVerification.index);
  }

  if (user?.user.level3VerificationStatus === 'verified') {
    redirect(PATHS.kycVerification.index);
  }

  const currentStep = step[step.length - 1];

  const handleSetStep = (value: Step) => {
    setStep([...step, value]);
  };

  return (
    <>
      {currentStep === 'KYC 3 Instruction' && (
        <div className="space-y-16 py-12 sm:mx-auto sm:w-2/3">
          <div className="flex flex-col items-center justify-center gap-4">
            <div className="relative mb-12">
              <motion.div
                className="absolute inset-0 rounded-full bg-tertiary-red/50"
                animate={{ scale: [1, 1.4, 1], opacity: [0.7, 0.6, 0.5] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatType: 'mirror',
                  ease: 'linear',
                }}
              />
              <div className="relative grid size-[5.75rem] place-content-center rounded-full bg-tertiary-red">
                <FaExclamation className="text-2xl text-red-700" size={30} />
              </div>
            </div>
            <h2 className="text-lg font-semibold">KYC Level 3</h2>
            <p className="rounded-lg border border-[#F2B8B5] bg-[#FCEEEE] p-2 text-center text-sm dark:bg-transparent">
              All documents must be clear, legible, and show your full name matching your account.
              Documents older than 3 months will not be accepted
            </p>
          </div>

          <Button type="button" className="w-full" onClick={() => handleSetStep('KYC 3 Form')}>
            Continue
          </Button>
        </div>
      )}
      {currentStep === 'KYC 3 Form' && (
        <div className="max-w-[47rem] space-y-8 rounded-2xl bg-white p-6 dark:bg-[#0A0A0A]">
          {pathname === PATHS.kycVerification.documentUpload ? (
            <div>
              <h2 className="text-lg font-bold">National Identification</h2>
              <p className="mt-2 text-sm">Enter your NIN and upload your ID card</p>
            </div>
          ) : null}

          {children}
        </div>
      )}
    </>
  );
}
