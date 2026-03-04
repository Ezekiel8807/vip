/* eslint-disable react/jsx-props-no-spreading */
import * as React from 'react';

import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, type, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label htmlFor={props.id} className="mb-0.5 inline-block text-xs">
            {label}
          </label>
        )}
        <input
          type={type}
          className={cn(
            'focus-visible:ring-inset-2 h-11 w-full rounded-[0.313rem] bg-white px-3 py-2 ring-1 ring-inset ring-input ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-sm placeholder:text-grey-3 hover:ring-primary-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-blue disabled:w-full disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:ring-offset-background disabled:focus-visible:ring-offset-background dark:bg-transparent dark:ring-[#C2C4CF] dark:placeholder:text-[#585858] dark:hover:ring-[#C2C4CF] dark:focus-visible:ring-[#C2C4CF]',
            className
          )}
          ref={ref}
          {...props}
        />
      </div>
    );
  }
);
Input.displayName = 'Input';

export { Input };
