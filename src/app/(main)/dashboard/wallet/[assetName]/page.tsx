'use client';

import { Suspense, useLayoutEffect } from 'react';
import WalletActionPanel from '@/features/dashboard/components/WalletActionPanel';
import Transactions from '@/features/dashboard/components/Transactions';
import Container from '@/components/Container';
import { useUser } from '@/providers/UserProvider';
import Modal from '@/components/Modal';
import UpgradeYourAccount from '@/features/dashboard/components/UpgradeYourAccount';
import { useRouter } from 'nextjs-toploader/app';
import { PATHS } from '@/constants/paths';
import { notFound, useParams } from 'next/navigation';

export default function Page() {
  const { user } = useUser();
  const router = useRouter();
  const { assetName } = useParams<{ assetName: CoinType }>();

  useLayoutEffect(() => {
    const validAssets: CoinType[] = ['btc', 'eth', 'usdt', 'ngn', 'bnb', 'sol', 'trx', 'usdc'];

    if (!validAssets.includes(assetName)) {
      notFound();
    }
  }, [router, assetName]);

  if (user && user?.user?.level2VerificationStatus !== 'verified') {
    return (
      <Modal open onClose={() => {}}>
        <UpgradeYourAccount
          featureName="Wallet"
          onContinue={() => {
            router.push(PATHS.kycVerification.index);
          }}
        />
      </Modal>
    );
  }

  return (
    <Container className="sm:bg-white xl:bg-[#f4f4f4] xl:pt-6">
      <div className="mx-auto grid w-full max-w-[1200px] flex-1 gap-6">
        <div className="space-y-6 overflow-hidden">
          <Suspense>
            <WalletActionPanel />
          </Suspense>
          <div className="h-full max-h-[600px] max-w-[42rem]">
            <Transactions
              showHeaderOnMobile
              transactionType="wallet"
              asset={assetName as CoinType}
            />
          </div>
        </div>
        <div />
      </div>
    </Container>
  );
}
