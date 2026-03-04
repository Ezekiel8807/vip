import React from 'react';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

interface KycCardProps {
  kycStatus: KycVerificationStatus;
  steps: { label: string; completed: boolean }[];
  level: number;
}

export default function KycCard({ kycStatus, steps, level }: KycCardProps) {
  const getKycStatus = (status: KycVerificationStatus | undefined) => {
    switch (status) {
      case 'verified': {
        return (
          <span className="y-0.5 inline-block rounded-[2px] bg-[rgba(8,145,86,0.25)] px-2 text-xs mix-blend-screen">
            Completed
          </span>
        );
      }
      case 'not-verified': {
        return (
          <span className="y-0.5 inline-block rounded-[2px] bg-primary-yellow/20 px-2 text-xs text-primary-yellow">
            Required
          </span>
        );
      }
      case 'pending': {
        return (
          <span className="y-0.5 inline-block rounded-[2px] bg-primary-yellow/20 px-2 text-xs text-primary-yellow">
            Pending
          </span>
        );
      }
      case 'failed': {
        return (
          <span className="y-0.5 inline-block rounded-[2px] bg-red-600/25 px-2 text-xs text-red-600">
            Failed
          </span>
        );
      }
      default:
        return null;
    }
  };
  return (
    <div
      className={cn(
        'rounded-2xl border bg-[rgba(135,190,255,0.08)]',
        kycStatus === 'verified' ? 'border-support-alte' : 'border-tertiary-grey'
      )}
    >
      <div
        className={cn(
          'flex items-center justify-between rounded-xl px-6 py-3.5',
          kycStatus === 'verified' ? 'bg-primary-blue text-white' : 'text-black'
        )}
      >
        <span className="font-bold dark:text-white">Level {level}</span>
        {getKycStatus(kycStatus)}
      </div>
      <ul className="space-y-2 px-6 py-5">
        {steps.map((step) => (
          <li
            key={step.label}
            className="rounded-10 flex items-start gap-2 border border-primary-blue p-2.5"
          >
            <span className="grid size-5 shrink-0 place-content-center rounded-full bg-[#0053B4]">
              <Check size={12} className="text-white" />
            </span>
            <span className={cn('text-sm', step.completed && 'line-through')}>{step.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
