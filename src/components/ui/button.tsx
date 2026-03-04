/* eslint-disable react/jsx-props-no-spreading */

import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { LoaderCircle } from 'lucide-react';

const buttonVariants = cva(
  'items-center rounded-full relative justify-center whitespace-nowrap  text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 dark:disabled:opacity-80',
  {
    variants: {
      variant: {
        default: 'bg-primary-blue text-primary-foreground hover:bg-primary-blue/90',
        destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
        outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
        link: 'text-primary underline-offset-4 hover:underline',
        plain: 'bg-transparent hover:bg-gray-200 dark:hover:bg-gray-700',
        'off-white': 'bg-off-white hover:bg-gray-200 dark:text-black',
        white:
          'bg-white text-primary-blue hover:bg-primary-blue hover:text-white hover:ring-1 hover:ring-white',
        'sky-blue': 'bg-primary-sky text-white hover:bg-white hover:text-primary-sky',
      },
      size: {
        default: 'h-12 px-4 font-bold py-2',
        sm: 'h-9 px-3',
        lg: 'h-11 px-8',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  isLoading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, isLoading, disabled, children, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        disabled={isLoading || disabled}
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      >
        <span
          className={cn('inline-flex items-center justify-center gap-2', isLoading && 'invisible')}
        >
          {children}
        </span>
        {isLoading && (
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <LoaderCircle className="animate-spin" />
          </span>
        )}
      </Comp>
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
