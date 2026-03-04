'use client';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import BonusPayLogo from '@/public/images/bonuspay-logo-sm.svg';
import Wallet from '@/public/images/wallet-lg.svg';
import { ChevronRight } from 'lucide-react';

interface SelectWalletTypeProps {
  selectedWalletType: WalletType | null;
  setSelectedWalletType: (value: WalletType | null) => void;
  onConfirm: () => void;
  onClose: () => void;
}

interface WalletOption {
  label: string;
  description: string;
  value: WalletType;
  logo: SvgrType;
}

const walletOptions: WalletOption[] = [
  {
    label: 'Bpayex Wallet',
    description: 'Sell from primary Bpayex wallet',
    logo: BonusPayLogo,
    value: 'internal',
  },
  {
    label: 'External Wallet',
    description: 'Sell from other wallets',
    logo: Wallet,
    value: 'external',
  },
];

export default function SelectWalletType({
  selectedWalletType,
  setSelectedWalletType,
  onConfirm,
  onClose,
}: SelectWalletTypeProps) {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="text-sm">Sell Via</p>

        <ul className="space-y-2">
          {walletOptions.map(({ label, description, logo: Logo, value }) => (
            <button
              key={value}
              type="button"
              className={cn(
                'primary-border flex w-full items-center justify-between rounded-[0.625rem] border p-3',
                selectedWalletType === value && 'bg-[#87BEFF1F]/[12%]'
              )}
              onClick={() => {
                setSelectedWalletType(value);
              }}
            >
              <div className="flex items-center gap-2">
                {value === 'internal' ? (
                  <Logo />
                ) : (
                  <div className="grid size-8 place-content-center rounded-[0.375rem] bg-[#00326D1A]/10">
                    <Logo className="size-6" />
                  </div>
                )}

                <div className="flex flex-col items-start">
                  <p className="text-sm font-semibold capitalize">{label}</p>
                  <p className="text-xs text-grey-3">{description}</p>
                </div>
              </div>
              <ChevronRight className="text-new-group-grey" />
            </button>
          ))}
        </ul>
      </div>

      <div className="flex justify-end gap-2">
        <Button
          onClick={onClose}
          type="button"
          variant="off-white"
          className="hidden w-[10rem] dark:bg-[#171717] dark:text-white/70 dark:hover:bg-[#171717]/80 sm:block"
        >
          Cancel
        </Button>

        <Button
          disabled={!selectedWalletType}
          onClick={onConfirm}
          type="button"
          className="w-full dark:text-white/70 sm:w-[10rem]"
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
