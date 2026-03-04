'use client';

import React, { useMemo } from 'react';
import { useGetUserBanksQuery } from '@/features/settings/hooks/useSettings';
import { PATHS } from '@/constants/paths';
import { Plus } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import UserBankCard from './UserBankCard';
import UserBankCardLoader from './UserBankCardLoader.';

interface SellModalProps {
  onContinue: () => void;
  onClose: () => void;
}

export default function SelectBankDestination({ onContinue, onClose }: SellModalProps) {
  const { data: userBanks, status } = useGetUserBanksQuery();

  const content: React.JSX.Element = useMemo(() => {
    const userBanksList = userBanks?.data.userBanks;

    if (status === 'pending') return <UserBankCardLoader />;

    if (status === 'success' && !!userBanksList?.length)
      return (
        <div className="space-y-2">
          <p className="mb-2 text-sm font-normal text-black/80 dark:text-white/80">
            Select preferred bank destination
          </p>
          {userBanksList.map((bankDetails) => (
            <UserBankCard
              key={`${bankDetails.bank_code}-${bankDetails.isBusinessAccount}`}
              bankDetails={bankDetails}
              isPreferredBank={
                userBanks.data.userPreferredBank?.bank_code === bankDetails.bank_code
              }
            />
          ))}
        </div>
      );

    return (
      <div className="grid h-20 place-content-center px-4 text-center text-sm text-grey-3">
        No bank details added.
      </div>
    );
  }, [status, userBanks?.data.userBanks, userBanks?.data.userPreferredBank?.bank_code]);

  return (
    <div className="space-y-8">
      {content}
      <Link
        href={PATHS.banksDetails}
        className="mx-auto flex w-fit items-center gap-1 text-sm font-bold text-primary-sky hover:underline"
      >
        <Plus size={14} /> <span>Add New Bank</span>
      </Link>

      <div className="flex justify-end gap-2">
        <Button
          onClick={onClose}
          type="button"
          variant="off-white"
          className="hidden w-[10rem] dark:bg-[#171717] dark:text-white/70 dark:hover:bg-[#171717]/80 sm:block"
        >
          Cancel
        </Button>
        {Boolean(userBanks?.data.userBanks.length) && (
          <Button
            onClick={onContinue}
            type="button"
            className="w-full dark:text-white/70 sm:w-[10rem]"
          >
            Continue
          </Button>
        )}
      </div>
    </div>
  );
}
