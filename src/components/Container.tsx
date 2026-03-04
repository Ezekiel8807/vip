/* eslint-disable react/jsx-props-no-spreading */
import { cn } from '@/lib/utils';
import { ComponentProps } from 'react';

interface ContanierProps extends Omit<ComponentProps<'section'>, 'className'> {
  className?: string;
}

export default function Container({ children, className, ...props }: ContanierProps) {
  return (
    <section
      className={cn(
        'flex w-full flex-1 flex-col bg-white px-6 pb-[8.625rem] dark:bg-[#121212] sm:bg-[#f4f4f4] xl:pb-4 xl:pl-[15.375rem] xl:pr-12',
        className
      )}
      {...props}
    >
      {children}
    </section>
  );
}
