'use client';

import CopyButton from '@/components/CopyButton';
import { Button } from '@/components/ui/button';
import { PATHS } from '@/constants/paths';
import { QUERY_KEYS } from '@/constants/queryKeys';
import { useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, CircleAlert } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

interface NairaTopUpDetailsProps {
  topUpDetails: NairaTopUpData;
}

export default function NairaTopUpDetails({ topUpDetails }: NairaTopUpDetailsProps) {
  const router = useRouter();
  const [count, setCount] = useState<number>(15 * 60);

  const queryClient = useQueryClient();

  useEffect(() => {
    if (count <= 0) return undefined;

    const interval = setInterval(() => {
      setCount((prevCount) => {
        if (prevCount <= 0) return 0;
        return prevCount - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [count]);

  return (
    <div className="space-y-8">
      <div className="py-2.5 text-center">
        <p>Transfer NGN {topUpDetails.youSend} to Bpayex</p>
        <p className="text-[10px] text-black/70 dark:text-white/70 sm:text-xs">
          Make a transfer to the account details below
        </p>
      </div>

      <div className="flex gap-2 rounded-xl border border-primary-yellow bg-primary-yellow/5 p-2">
        <span>
          <CircleAlert className="size-4 text-red-500" />{' '}
        </span>
        <p className="text-[10px] sm:text-xs">
          Make your deposit from a bank account that shows your legal name provided to us during
          your KYC to prevent loss or withholding of funds; third-party transactions are not
          permitted.
        </p>
      </div>

      <div className="rounded-2xl border border-[#C2C4CF33] bg-[rgba(98,109,125,0.05)] px-6 py-2.5">
        <div className="flex items-center justify-between pb-1">
          <div>
            <p className="text-[10px] text-[#A5A5A5] sm:text-xs">Account Number</p>
            <p className="text-xs sm:text-sm">{topUpDetails.accountNumber}</p>
          </div>
          <CopyButton buttonClassName="text-[#C2C4CF]" value={topUpDetails.accountNumber}>
            Copy
          </CopyButton>
        </div>

        <hr className="border-[#C2C4CF33] pb-5" />

        <div className="grid grid-cols-2 gap-x-4 pb-5">
          <div>
            <p className="text-[10px] text-xs text-[#A5A5A5]">Account Name</p>
            <p className="text-xs capitalize sm:text-sm">
              {topUpDetails.accountName.toLowerCase()}
            </p>
          </div>
          <div className="justify-self-end">
            <p className="text-[10px] text-[#A5A5A5] sm:text-xs">Bank Name</p>
            <p className="text-xs capitalize sm:text-sm">{topUpDetails.bankName.toLowerCase()}</p>
          </div>
        </div>

        {/* <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-grey-3">Deposit Amount</p>
            <p> NGN {topUpDetails.youSend}</p>
          </div>
          <CopyButton buttonClassName="text-primary-blue" value={topUpDetails.youSend}>
            Copy
          </CopyButton>
        </div> */}
        {/* <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-grey-3">You Receive</p>
            <p> NGN {topUpDetails.youReceive}</p>
          </div>
        </div> */}

        <div className="flex justify-center gap-1 border-t border-dashed border-[#C2C4CF33] py-2 text-[10px] sm:text-xs">
          <p className="text-black/80 dark:text-white/80">
            This account is for this transaction only and will expire in{' '}
          </p>
          <span className="font-semibold tabular-nums text-primary-blue dark:text-white">
            {Math.floor(count / 60)}:{(count % 60).toString().padStart(2, '0')}
          </span>
        </div>
      </div>

      <Button
        type="button"
        className="w-full"
        onClick={() => {
          queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.getUser] });
          router.replace(PATHS.dashboard);
          setCount(0);
        }}
      >
        <ArrowLeft className="size-5" /> I have sent the money
      </Button>
    </div>
  );
}
