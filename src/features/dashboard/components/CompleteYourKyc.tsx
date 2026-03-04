import React from 'react';
import { useUser } from '@/providers/UserProvider';
import InfoGlowingCircle from '@/components/InfoGlowingCircle';
import ErrorGlowingCircle from '@/components/ErrorGlowingCircle';
import { Button } from '@/components/ui/button';
import { useRouter } from 'nextjs-toploader/app';
import { PATHS } from '@/constants/paths';

export default function CompleteYourKyc() {
  const { user } = useUser();
  const router = useRouter();

  return (
    <div className="mt-8 flex flex-col items-center justify-center p-7">
      {user?.user.level2VerificationStatus === 'pending' && (
        <>
          <InfoGlowingCircle />
          <div className="mt-10 flex flex-col items-center justify-center space-y-5">
            <h4 className="text-xl font-bold">Verification Processing!</h4>
            <p className="text-center text-sm">
              Your KYC request is being processed. <br />
              You will receive an email when your request has been completed.
            </p>
          </div>
        </>
      )}
      {user?.user.level2VerificationStatus !== 'pending' && (
        <>
          <ErrorGlowingCircle />
          <div className="mt-10 flex flex-col items-center justify-center space-y-5">
            <h4 className="text-xl font-bold">Verification Required!</h4>
            <p className="text-center text-sm">Complete you KYC verification to trade</p>
            <Button onClick={() => router.push(PATHS.kycVerification.index)} className="w-full">
              Complete KYC
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
