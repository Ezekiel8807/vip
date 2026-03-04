'use client';

import { MobileTopUpType } from '@/lib/types';
import { cn } from '@/lib/utils';
import GlobalTopUpIcon from '@/public/images/global-top-up-icon.svg';
import LocalTopUpIcon from '@/public/images/local-top-up-icon.svg';

interface SelectMobileTopUpTypeProps {
  setSelectedMobileTopUpType: (value: MobileTopUpType | null) => void;
  onContinue: (value: MobileTopUpType) => void;
}

interface TopUpOption {
  label: string;
  value: MobileTopUpType;
  logo: SvgrType;
}

const topUpOptions: TopUpOption[] = [
  {
    label: 'Local Top-up',
    logo: LocalTopUpIcon,
    value: MobileTopUpType.Local,
  },
  {
    label: 'Global Top-up',
    logo: GlobalTopUpIcon,
    value: MobileTopUpType.Global,
  },
];

export default function SelectMobileTopUpType({
  setSelectedMobileTopUpType,
  onContinue,
}: SelectMobileTopUpTypeProps) {
  return (
    <div className="space-y-8">
      <ul className="flex flex-col items-center justify-center gap-4 sm:flex-row">
        {topUpOptions.map(({ label, logo: Logo, value }, index) => (
          <button
            key={value}
            type="button"
            className={cn(
              'flex w-full items-center justify-center rounded-full p-3 sm:justify-start sm:rounded-[0.625rem]',
              index === 0 ? 'bg-[#E6CE51] text-black/80' : 'bg-primary-blue text-white'
            )}
            onClick={() => {
              setSelectedMobileTopUpType(value);
              onContinue(value);
            }}
          >
            <div className="flex items-center gap-4">
              <div className="grid size-8 place-content-center rounded-[6px] bg-[#8181811A]">
                <Logo />
              </div>

              <div className="flex flex-col items-start">
                <p className="text-sm font-semibold capitalize">{label}</p>
              </div>
            </div>
          </button>
        ))}
      </ul>
    </div>
  );
}
