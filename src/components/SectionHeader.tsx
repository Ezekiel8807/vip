'use client';

import { cn } from '@/lib/utils';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'nextjs-toploader/app';

interface SectionHeaderProps {
  title: string;
  description?: string;
  className?: string;
  showBackButton?: boolean;
  onBackButtonClick?: () => void;
}

export default function SectionHeader({
  title,
  description,
  showBackButton,
  onBackButtonClick,
  className,
}: SectionHeaderProps) {
  const router = useRouter();

  return (
    <header className={cn('mt-6 space-y-2.5 dark:text-white', className)}>
      <div className="flex flex-col items-start gap-2.5">
        <button
          type="button"
          className={cn('flex items-center gap-2', !showBackButton && 'xl:hidden')}
          onClick={() => {
            if (onBackButtonClick) {
              onBackButtonClick();
            } else {
              router.back();
            }
          }}
        >
          <ArrowLeft />
          {showBackButton && (
            <span className="hidden text-[0.984rem] font-bold xl:inline-block">Back</span>
          )}
        </button>
        <h2 className="text-2xl font-bold leading-6 xl:text-4xl">{title}</h2>
      </div>
      {description && <p className="mt-2 text-sm">{description}</p>}
    </header>
  );
}
