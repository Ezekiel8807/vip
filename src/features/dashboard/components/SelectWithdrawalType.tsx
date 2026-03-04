'use client';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import UsernameWithdraw from '@/public/images/username-withdraw.svg';
import ExternalWithdraw from '@/public/images/external-withdraw.svg';
import { ChevronRight } from 'lucide-react';

type WithdrawalType = 'external' | 'username' | 'default-bank';

interface SelectWithdrawalTypeProps {
  selectedWithdrawalType: WithdrawalType | null;
  setSelectedWithdrawalType: (value: WithdrawalType | null) => void;
  onConfirm: () => void;
  onClose: () => void;
}

interface WalletOption {
  label: string;
  description: string;
  value: WithdrawalType;
  logo: SvgrType;
}

const walletOptions: WalletOption[] = [
  {
    label: 'External Wallet',
    description: 'Withdraw to other crypto apps',
    logo: ExternalWithdraw,
    value: 'external',
  },
  {
    label: 'Username',
    description: 'Withdraw to a Bpayex user',
    logo: UsernameWithdraw,
    value: 'username',
  },
];

export default function SelectWithdrawalType({
  selectedWithdrawalType,
  setSelectedWithdrawalType,
  onConfirm,
  onClose,
}: SelectWithdrawalTypeProps) {
  return (
    <div className="space-y-8">
      <ul className="space-y-2">
        {walletOptions.map(({ label, description, logo: Logo, value }) => (
          <button
            key={value}
            type="button"
            className={cn(
              'primary-border flex w-full items-center justify-between rounded-[0.625rem] border p-3',
              selectedWithdrawalType === value && 'bg-[#87BEFF1F]/[12%]'
            )}
            onClick={() => {
              setSelectedWithdrawalType(value);
            }}
          >
            <div className="flex items-center gap-2">
              <div className="grid size-8 place-content-center rounded-[6px] bg-[#8181811A]">
                <Logo />
              </div>

              <div className="flex flex-col items-start">
                <p className="text-sm font-semibold capitalize">{label}</p>
                <p className="text-xs text-grey-3">{description}</p>
              </div>
            </div>
            <ChevronRight className="text-new-group-grey" />
          </button>
        ))}
      </ul>

      <div className="flex justify-end gap-2">
        <Button
          onClick={onClose}
          type="button"
          variant="off-white"
          className="hidden w-[10rem] sm:block"
        >
          Cancel
        </Button>

        <Button
          disabled={!selectedWithdrawalType}
          onClick={onConfirm}
          type="button"
          className="w-full sm:w-[10rem]"
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
