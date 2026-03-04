import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

export default function TradeActionPanelLoader({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        '-mx-6 space-y-6 rounded-b-3xl bg-black px-6 pb-6 pt-3 lg:-mx-0 lg:rounded-3xl',
        className
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Skeleton className="size-9 rounded-full bg-[#191919]" />
          <div className="space-y-1">
            <Skeleton className="h-4 w-10 bg-[#191919]" />
            <Skeleton className="h-4 w-10 bg-[#191919]" />
          </div>
        </div>
        <div className="space-y-1">
          <Skeleton className="h-4 w-10 bg-[#191919]" />
          <Skeleton className="ml-auto h-4 w-4 bg-[#191919]" />
        </div>
      </div>
      <Skeleton className="h-12 rounded-[.625rem] bg-[#191919]" />

      <div className="h-[9.8rem] space-y-4 rounded-3xl bg-[rgba(59,89,152,0.25)] py-6 pl-4 pr-2">
        <div className="flex items-center justify-between">
          <p className="text-xs uppercase text-grey-1-background">WALLET BALANCE</p>
        </div>
        <Skeleton className="h-6 w-40 bg-[rgba(255,255,255,0.10)]" />
        <Skeleton className="h-6 w-20 bg-[rgba(255,255,255,0.10)]" />
      </div>

      <div className="flex gap-3">
        {[1, 2, 3, 4].map((num) => (
          <Skeleton
            key={num}
            className="h-[5.5625rem] w-full rounded-lg bg-[#0F1626] sm:h-[3.5625rem]"
          />
        ))}
      </div>
    </div>
  );
}
