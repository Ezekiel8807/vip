import React from 'react';
import ErrorGlowingCircle from '@/components/ErrorGlowingCircle';
import { Button } from '@/components/ui/button';

interface UpgradeYourAccountProps {
  featureName: string;
  onContinue: () => void;
}

export default function UpgradeYourAccount({ featureName, onContinue }: UpgradeYourAccountProps) {
  return (
    <div className="mt-8 flex flex-col items-center justify-center p-7">
      <ErrorGlowingCircle />
      <div className="mt-10 flex flex-col items-center justify-center space-y-5">
        <h4 className="text-xl font-bold">Upgrade your Account</h4>
        <p className="text-center text-sm">You need to upgrade your KYC for {featureName}</p>
        <Button onClick={onContinue} className="w-full">
          Continue
        </Button>
      </div>
    </div>
  );
}
