import React from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import BackIconButton from '@/components/BackIconButton';
import { useParams } from 'next/navigation';
import { cn } from '@/lib/utils';

export default function WalletActionPanelLoader() {
  const { assetName } = useParams<{ assetName: CoinType }>();
  const isNaira = assetName === 'ngn';
  return (
    <div>
      <div className="-mx-6 hidden h-[21.875rem] space-y-6 rounded-b-3xl bg-black px-6 pb-6 pt-3 lg:-mx-0 lg:rounded-3xl xl:block">
        <div className="flex items-center gap-2.5">
          <Skeleton className="size-9 rounded-full bg-[#191919]" />
          <Skeleton className="h-4 w-10 bg-[#191919]" />
        </div>
        {!isNaira && (
          <div className="flex gap-5">
            <Skeleton className="h-8 w-[14rem] bg-[#191919]" />
            <Skeleton className="h-8 w-[5.4375rem] bg-[#191919]" />
          </div>
        )}
        <div className="flex h-[7.2rem] gap-3 rounded-3xl bg-[rgba(59,89,152,0.25)] py-6 pl-4 pr-2">
          <div className="flex items-center gap-2">
            <Skeleton className="size-[72px] items-center rounded-full bg-[rgba(255,255,255,0.10)]" />
            <div className="flex flex-col gap-4">
              <p className="text-xs uppercase text-grey-1-background">WALLET BALANCE</p>
              <Skeleton className="w-30 h-4 bg-[rgba(255,255,255,0.10)]" />
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          {(isNaira ? [1] : [1, 2, 3, 4]).map((num) => (
            <Skeleton
              key={num}
              className="h-[5.5625rem] w-full rounded-lg bg-[#0F1626] sm:h-[3.5625rem]"
            />
          ))}
        </div>
      </div>

      {/* Mobile */}
      <div className="space-y-6 xl:hidden">
        <header className="-ml-2 flex items-center gap-1.5 py-3 xl:-my-2 xl:text-white">
          <BackIconButton className="hover:bg-grey-800 xl:hover:bg-gray-800" />
          <Skeleton className="h-4 w-12" />
        </header>
        {!isNaira && (
          <div className="flex w-full gap-4">
            <Skeleton className="h-[2.125rem] w-full max-w-[200px] rounded-[0.625rem]" />
            <Skeleton className="h-[2.125rem] w-12 rounded-[0.625rem]" />
          </div>
        )}
        <div className="flex flex-col items-center justify-center gap-y-6 p-3.5">
          <Skeleton className="size-[4.5rem] rounded-full" />
          <Skeleton className="mt-4 h-8 w-32 rounded-none" />
          <div className="flex gap-4">
            <Skeleton className="h-4 w-[5.75rem] rounded-none" />
            <Skeleton className="h-4 w-[5.75rem] rounded-none" />
          </div>
        </div>
        <div className={cn('grid gap-2', isNaira ? 'grid-cols-1' : 'grid-cols-4')}>
          {(isNaira ? [1] : [1, 2, 3, 4]).map((num) => (
            <Skeleton key={num} className="h-[5.5625rem] rounded-lg sm:h-[3.5625rem]" />
          ))}
        </div>
      </div>
    </div>
  );
}
