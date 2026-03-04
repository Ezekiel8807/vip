'use client';

import { Button } from '@/components/ui/button';
import { useRouter } from 'nextjs-toploader/app';
import { PATHS } from '@/constants/paths';
import { useUser } from '@/providers/UserProvider';
import { useCallback, useMemo, useState } from 'react';
import KycCard from '@/features/settings/components/KycCard';
import KycPendingModal from '@/components/KycPendingModal';

interface KycLevel {
  steps: Array<{ label: string; completed: boolean }>;
  status: KycVerificationStatus;
}

export default function KYCVerification() {
  const [showKycPendingModal, setShowKycPendingModal] = useState<boolean>(false);
  const router = useRouter();
  const { user } = useUser();

  const kycLevels: KycLevel[] = useMemo<KycLevel[]>(
    () =>
      user
        ? [
            {
              status: user.user.userStates.hasUpdatedProfile ? 'verified' : 'pending',
              steps: [
                {
                  label: 'Verify your email address',
                  completed: true,
                },
                {
                  label: 'Complete your profile set up',
                  completed: user.user.userStates.hasUpdatedProfile,
                },
              ],
            },
            {
              status: user.user.level2VerificationStatus,
              steps: [
                {
                  label: 'Verify your BVN to upgrade to level 2 and start your first trade',
                  completed: user.user.level2VerificationStatus === 'verified',
                },
              ],
            },
            {
              status: user.user.level3VerificationStatus,
              steps: [
                {
                  label: 'Complete your identity verification to unlock higher transaction limits',
                  completed: user.user.level3VerificationStatus === 'verified',
                },
              ],
            },
          ]
        : [],
    [user]
  );

  const handleUpgradeKyc = useCallback(() => {
    if (user?.user?.level3VerificationStatus === 'pending') {
      setShowKycPendingModal(true);
      return;
    }
    if (user && !user?.user?.userStates.hasUpdatedProfile) {
      router.push(`${PATHS.editProfile}?redirect=${PATHS.kycVerification}`);
      return;
    }
    if (user && user?.user?.level2VerificationStatus !== 'verified') {
      router.push(PATHS.kycVerification.bvn);
      return;
    }
    router.push(PATHS.kycVerification.documentUpload);
  }, [user, router, setShowKycPendingModal]);

  return (
    <div>
      <KycPendingModal
        showKycPendingModal={showKycPendingModal}
        setShowKycPendingModal={setShowKycPendingModal}
      />
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-x-4">
        {/* Level 1 */}

        {kycLevels.map((level, index) => (
          <KycCard
            kycStatus={level.status}
            key={String(index + 1)}
            level={index + 1}
            steps={level.steps}
          />
        ))}

        {user && !user?.user?.userStates.hasUpdatedProfile && (
          <Button
            onClick={() => router.push(`${PATHS.editProfile}?redirect=${PATHS.kycVerification}`)}
            className="mt-8 w-full"
          >
            Complete your level 1 KYC
          </Button>
        )}
        {user &&
          user?.user?.userStates.hasUpdatedProfile &&
          !['verified', 'pending'].includes(user?.user?.level2VerificationStatus) && (
            <Button onClick={() => router.push(PATHS.kycVerification.bvn)} className="mt-8 w-full">
              Upgrade to level 2
            </Button>
          )}
      </div>
      {user && user?.user?.customerLevel > 1 && user?.user?.customerLevel < 3 && (
        <Button onClick={handleUpgradeKyc} className="mt-8 w-full md:w-1/2">
          Upgrade to Level 3
        </Button>
      )}
    </div>
  );
}
