'use client';

import { Button } from '@/components/ui/button';
import { FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { LocalTopUpFormValues } from '@/lib/validation';
import { useState } from 'react';
import { Control, ControllerRenderProps, UseFormSetValue } from 'react-hook-form';

const QUICK_SELECT_AIRTIME_AMOUNT = [200, 600, 1800, 2000];
const AMOUNT_REGEX = /^\d*\.?\d*$/;

interface LocalAirtimeTopUpProps {
  control: Control<LocalTopUpFormValues>;
  setValue: UseFormSetValue<LocalTopUpFormValues>;
}

export default function LocalAirtimeTopUp({ control, setValue }: LocalAirtimeTopUpProps) {
  const [activeAirtimeAmount, setActiveAirtimeAmount] = useState<number | null>(null);

  const handleOnChangeInput = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: ControllerRenderProps<LocalTopUpFormValues, 'amount'>
  ) => {
    const { value } = e.target;

    if (value === '' || AMOUNT_REGEX.test(value)) {
      field.onChange(value);
    }
  };

  const handleQuickSelectAirtimeAmount = (airtimeAmount: number) => {
    if (airtimeAmount === activeAirtimeAmount) {
      setActiveAirtimeAmount(null);
      setValue('amount', '', { shouldValidate: false });
    } else {
      setActiveAirtimeAmount(airtimeAmount);
      setValue('amount', String(airtimeAmount), { shouldValidate: false });
    }
  };

  return (
    <div>
      <FormField
        control={control}
        name="amount"
        render={({ field }) => (
          <FormItem className="relative">
            <FormControl>
              <Input
                type="text"
                inputMode="decimal"
                placeholder="Enter amount"
                value={field.value}
                onBlur={field.onBlur}
                name={field.name}
                ref={field.ref}
                onChange={(e) => handleOnChangeInput(e, field)}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <div className="mt-2 flex space-x-2">
        {QUICK_SELECT_AIRTIME_AMOUNT.map((amount) => (
          <Button
            key={amount}
            type="button"
            variant="white"
            onClick={() => handleQuickSelectAirtimeAmount(amount)}
            className={cn(
              'h-auto w-20 rounded-md border border-[#C2C4CF] px-0 py-1 text-center text-sm font-medium',
              amount === activeAirtimeAmount
                ? 'border-primary-blue bg-primary-blue text-white dark:border-white'
                : 'text-[#C2C4CF] hover:bg-off-white hover:text-black/50 dark:bg-transparent dark:hover:bg-gray-900/10 dark:hover:text-white/50'
            )}
          >
            {amount}
          </Button>
        ))}
      </div>
    </div>
  );
}
