'use client';

import { Button } from '@/components/ui/button';
import { useGetUserBanksQuery } from '@/features/settings/hooks/useSettings';
import { PATHS } from '@/constants/paths';
import { useRouter } from 'nextjs-toploader/app';
import { useMemo } from 'react';
import BankDetailsCard from '@/features/settings/components/BankDetailsCard';
import BankDetailsCardLoader from '@/features/settings/components/BankDetailsCardLoader';

export default function BankDetails() {
  const { data: banksList, status: banksListStatus } = useGetUserBanksQuery();
  const router = useRouter();

  const content = useMemo(() => {
    const filteredBankList =
      banksList?.data.userBanks.filter((bankDetails) => !bankDetails.isBusinessAccount) || [];
    if (banksListStatus === 'pending') return <BankDetailsCardLoader />;
    if (banksListStatus === 'success' && filteredBankList.length)
      return (
        <div className="space-y-2 overflow-y-auto sm:max-h-[350px]">
          {filteredBankList.map((bankDetails) => (
            <BankDetailsCard key={bankDetails._id} bankDetails={bankDetails} />
          ))}
        </div>
      );

    return (
      <div className="mx-auto grid h-[12.813rem] max-w-[19.938rem] place-content-center text-center text-sm">
        Opps! We have no record of your personal account. Click add new to input personal payout
        account.
      </div>
    );
  }, [banksList?.data.userBanks, banksListStatus]);

  return (
    <>
      {content}
      <Button
        className="mx-auto mt-12 block w-full max-w-[19.938rem] xl:mt-0"
        onClick={() => router.push(PATHS.addPersonalBankAccount)}
      >
        Add New
      </Button>
    </>
  );
}
