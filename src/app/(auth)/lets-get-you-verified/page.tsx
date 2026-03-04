import { Metadata } from 'next';
import AuthFormWrapper from '@/features/auth/components/AuthFormWrapper';
import WearAMask from '@/public/images/wear-a-mask.svg';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import Lock from '@/public/images/lock.svg';
import ColorFilter from '@/public/images/color-filter.svg';
import { buttonVariants } from '@/components/ui/button';
import Link from 'next/link';
import { PATHS } from '@/constants/paths';

interface Step {
  title: string;
  isCompleted?: boolean;
  icon?: typeof ColorFilter;
}

export const metadata: Metadata = {
  title: 'Upgrade Account',
};

const steps: Step[] = [
  {
    title: 'Verify your email address',
    isCompleted: true,
  },
  {
    title: 'Complete your profile set up',
    isCompleted: true,
  },
  { title: 'Upgrade account to level 2', icon: ColorFilter },
  { title: 'Enable two-factor authentication', icon: Lock },
];

export default function page() {
  return (
    <AuthFormWrapper showBackButton={false}>
      <WearAMask className="mx-auto" />
      <h4 className="text-xl font-bold leading-6">Awesome! Now let’s get you verified!</h4>
      <p className="mt-2.5 text-center text-sm">
        Complete your KYC level 1 to enjoy full features.{' '}
      </p>
      <div className="mt-5 space-y-2">
        {steps.map((step) => (
          <div
            key={step.title}
            className={cn(
              'flex items-center gap-3 rounded-[0.625rem] border px-2 py-2.5 text-sm',
              step.isCompleted
                ? 'border-[#0053B4] bg-[rgba(0,83,180,0.03)]'
                : 'border-[rgba(194,196,207,0.20)] bg-white dark:border-[#2E2E2E] dark:bg-[#2E2E2E]'
            )}
          >
            <span
              className={cn(
                'grid size-5 place-content-center rounded-full',
                step.isCompleted ? 'bg-[#0053B4]' : 'bg-[#CACACA]'
              )}
            >
              {!step.icon && <Check size={12} className="text-white" />}
              {step.icon && <step.icon />}
            </span>
            {step.title}
          </div>
        ))}
      </div>
      <Link
        href={PATHS.BVN_VERIFICATION}
        className={buttonVariants({ className: 'mt-5 flex w-full items-center' })}
      >
        Start Now
      </Link>
      <Link
        href={PATHS.dashboard}
        className="mx-auto block w-fit font-bold text-primary-sky hover:underline"
      >
        Skip
      </Link>
    </AuthFormWrapper>
  );
}
