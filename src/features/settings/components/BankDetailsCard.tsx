'use client';

import CopyButton from '@/components/CopyButton';
import { PATHS } from '@/constants/paths';
import Link from 'next/link';

interface BankDetailsCardProps {
  bankDetails: BankDetail;
  isEdit?: boolean;
}

export default function BankDetailsCard({ bankDetails, isEdit }: BankDetailsCardProps) {
  return (
    <div className="max-w-[31.875rem] overflow-hidden rounded-[1.125rem] border border-tertiary-grey">
      <div className="flex flex-col items-center bg-[#01162E] p-6 text-white">
        <p className="text-sm font-medium uppercase leading-6 xl:text-xl">
          {bankDetails.account_name}
        </p>
        <div className="mt-8 flex items-center gap-3 xl:mt-12">
          <p className="gap-2 text-2xl font-bold xl:text-4xl">{bankDetails.account_number}</p>
          <CopyButton value={bankDetails.account_number} />
        </div>
        <p className="mt-3.5 text-xs font-medium uppercase xl:text-[1.125rem]">
          {bankDetails.bank_name}
        </p>
      </div>
      {!isEdit && (
        <Link
          href={PATHS.editPersonalBankDetails(bankDetails._id)}
          className="block cursor-pointer rounded-b-[1.125rem] bg-primary-sky p-[0.938rem] text-center text-sm font-medium capitalize text-white transition-colors duration-300 hover:bg-primary-blue/50 xl:text-xl"
        >
          Edit Bank Information
        </Link>
      )}
    </div>
  );
}
