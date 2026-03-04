import { Skeleton } from '@/components/ui/skeleton';

export default function UserBankCardLoader() {
  return (
    <div className="space-y-2">
      {[1, 2, 3].map((num) => (
        <div
          key={num}
          className="rounded-10 primary-border flex h-14 w-full gap-2.5 border bg-white p-2.5 dark:bg-black"
        >
          <Skeleton className="size-5 rounded-full" />
          <div className="space-y-1">
            <Skeleton className="h-2.5 w-20" />
            <Skeleton className="h-2.5 w-14" />
            <Skeleton className="h-2.5 w-20" />
          </div>
        </div>
      ))}
    </div>
  );
}
