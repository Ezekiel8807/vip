import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

export default function BankDetailsCardLoader({ isEdit }: { isEdit?: boolean }) {
  return (
    <div className="max-w-[31.875rem]">
      <div
        className={cn(
          'flex h-[10.375rem] flex-col items-center rounded-t-[1.125rem] bg-[#01162E] p-6 text-white',
          isEdit ? 'rounded-[1.125rem]' : 'rounded-t-[1.125rem]'
        )}
      >
        <Skeleton className="h-6 w-[90%] bg-primary-blue/50" />
        <Skeleton className="mt-8 flex h-8 w-[60%] items-center gap-3 bg-primary-blue/50 xl:mt-12" />
        <Skeleton className="mt-3.5 h-6 w-[70%] bg-primary-blue/50" />
      </div>
      {!isEdit && (
        <div className="grid h-[3.625rem] place-content-center rounded-b-[1.125rem] bg-primary-sky">
          <Skeleton className="h-6 w-40 bg-primary-blue/30" />
        </div>
      )}
    </div>
  );
}
