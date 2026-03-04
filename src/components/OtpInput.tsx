/* eslint-disable react/jsx-props-no-spreading */
import { cn } from '@/lib/utils';
import React from 'react';
import OTPInput from 'react-otp-input';

interface OtpInputProps {
  numInputs?: number;
  value?: string;
  onChange: (value: string) => void;
  isPending?: boolean;
  isPinInput?: boolean;
}

export default function OtpInput({
  numInputs = 6,
  value,
  onChange,
  isPending,
  isPinInput,
}: OtpInputProps) {
  return (
    <OTPInput
      value={value}
      onChange={onChange}
      numInputs={numInputs}
      inputStyle={{ width: '' }}
      renderInput={(props) => (
        <input
          {...props}
          readOnly={isPending}
          className={cn(
            'focus-visible:ring-inset-2 h-11 w-full max-w-[60px] rounded-[5px] border border-none outline-none ring-1 ring-input transition-all duration-300 read-only:opacity-50 hover:ring-primary-blue focus-visible:ring-primary-blue dark:bg-[#2E2E2E]',
            {
              'dark:focus:ring-inputFocus hover:ring-1 hover:ring-primary-blue focus:ring-2 focus:ring-primary-blue dark:text-white dark:hover:ring-primary-blue':
                !isPending,
              'readonly:text-primary-blue selection:bg-transparent dark:read-only:text-white':
                isPending,
            }
          )}
          type={isPinInput ? 'password' : 'tel'}
          inputMode="numeric"
          placeholder="-"
        />
      )}
      containerStyle={{
        gap: '10px',
      }}
      shouldAutoFocus
    />
  );
}
