'use client';

import React, { useState } from 'react';
import Naira from '@/public/images/naira.svg';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUser } from '@/providers/UserProvider';

interface TradingOptionsProps {
  onClose: () => void;
  onContinue: () => void;
  setShowKycModal: (value: boolean) => void;
}

interface Option {
  label: string;
  description: string;
  icon: React.FC<React.SVGProps<SVGElement>>;
}

const options: Option[] = [
  { label: 'Naira Top up', description: 'Get fiat for trading', icon: Naira },
];

export default function TradingOptions({
  onClose,
  onContinue,
  setShowKycModal,
}: TradingOptionsProps) {
  const [selectedOption, setSelectedOption] = useState<Option[][number]>();
  const { user } = useUser();

  const handleContinue = () => {
    if (user?.user.customerLevel !== 3) {
      setShowKycModal(true);
    } else {
      onContinue();
    }
  };

  return (
    <>
      <p className="text-sm leading-6">More trading options</p>
      {options.map((option) => (
        <button
          key={option.label}
          type="button"
          className={cn(
            'rounded-10 rounded-10 primary-border mt-2 flex items-center gap-2 border p-2.5 hover:bg-primary-blue/10 dark:hover:bg-primary-blue/40',
            selectedOption?.label === option.label && 'bg-[rgba(135,190,255,0.12)]'
          )}
          onClick={() => setSelectedOption(option)}
        >
          <div className="rounded-lg bg-tertiary-green/10 p-2.5">
            <Naira />
          </div>
          <div>
            <h4 className="text-left text-sm font-bold">{option.label}</h4>
            <p className="text-left text-xs leading-6">{option.description}</p>
          </div>
          <ChevronRight className="ml-auto text-new-group-grey" />
        </button>
      ))}
      <div className="mt-8 flex justify-end gap-2">
        <Button
          onClick={onClose}
          type="button"
          variant="off-white"
          className="hidden w-[10rem] sm:block"
        >
          Cancel
        </Button>

        <Button
          disabled={!selectedOption}
          onClick={handleContinue}
          type="button"
          className="w-full sm:w-[10rem]"
        >
          Continue
        </Button>
      </div>
    </>
  );
}
