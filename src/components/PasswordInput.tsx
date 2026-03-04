/* eslint-disable react/jsx-props-no-spreading */

'use client';

import * as React from 'react';

import { cn } from '@/lib/utils';
import { Eye, EyeOff } from 'lucide-react';
import { useFormContext } from 'react-hook-form';
import { Input } from './ui/input';

const PASSWORD_REQUIREMENTS: string[] = [
  'At Least 8 Characters',
  'Lowercase Letter (a-z)',
  'Uppercase Letter (A-Z)',
  'Numbers (0-9)',
  'Special Character (#,*)',
];

export interface PasswordInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  listValidationErrors?: boolean;
}

const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ className, type, name, listValidationErrors, ...props }, ref) => {
    const [isPasswordVisible, setIsPasswordVisible] = React.useState<boolean>(false);
    const {
      setValue,
      formState: { errors },
    } = useFormContext();

    const errorTypes = name ? errors[name]?.types : undefined;

    const passwordValidationErrors = React.useMemo<string[] | string>(() => {
      if (!name || !errors || !errorTypes) return [];

      const errorValues = Object.values(errorTypes)?.[0];

      if (typeof errorValues === 'string') return [errorValues];

      return errorValues;
    }, [errorTypes, errors, name]);

    return (
      <div>
        <div className="relative">
          <Input
            type={isPasswordVisible ? 'text' : 'password'}
            ref={ref}
            {...props}
            className={cn('pe-10', className)}
            onChange={(e) => {
              setValue(String(name), e.target.value, { shouldValidate: true });
            }}
          />
          <button
            type="button"
            onClick={() => setIsPasswordVisible(!isPasswordVisible)}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-2 transition-colors hover:bg-gray-200 dark:hover:bg-gray-700"
            title={isPasswordVisible ? 'Hide password' : 'Show password'}
          >
            {isPasswordVisible ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
          </button>
        </div>
        {listValidationErrors && Boolean(passwordValidationErrors.length) && (
          <ul>
            {PASSWORD_REQUIREMENTS.map((requirement) => {
              const isRequirementMet = !passwordValidationErrors.includes(requirement);
              return (
                <li
                  key={requirement}
                  className={cn(
                    'text-light text-[0.625rem] leading-6 text-primary-blue dark:text-primary-sky',
                    isRequirementMet && 'text-new-group-grey line-through'
                  )}
                >
                  {requirement}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    );
  }
);

PasswordInput.displayName = 'PasswordInput';

export { PasswordInput };
