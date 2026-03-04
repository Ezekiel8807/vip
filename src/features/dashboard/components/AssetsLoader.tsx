import { Skeleton } from '@/components/ui/skeleton';

export default function AssetsLoader() {
  return (
    <div className="mt-2 space-y-2">
      {[1, 2, 3].map((num) => (
        <div
          key={num}
          className="primary-border flex h-[3.625rem] items-center justify-between rounded-[0.625rem] border p-2.5"
        >
          <div className="flex items-center gap-2">
            <Skeleton className="size-8" />
            <div className="space-y-2.5">
              <Skeleton className="h-2.5 w-14" />
              <Skeleton className="h-2.5 w-8" />
            </div>
          </div>
          <div className="flex flex-col items-end gap-2.5">
            <Skeleton className="h-2.5 w-14" />
            <Skeleton className="h-2.5 w-8" />
          </div>
        </div>
      ))}
    </div>
  );
}
