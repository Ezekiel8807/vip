export default function SkeletonPlaceholder() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {[...Array(3)].map((_, i) => (
        <div
          // eslint-disable-next-line react/no-array-index-key
          key={i}
          className="flex w-full animate-pulse flex-col gap-y-6 rounded-xl bg-black/10 pb-6 dark:bg-white/10"
        >
          <div className="flex w-full items-center justify-between rounded-xl bg-black/5 px-4 py-4 dark:bg-white/5">
            <div className="w-12 rounded-full bg-black/5 py-2 dark:bg-white/5" />
            <div className="w-16 rounded-full bg-black/5 py-2 dark:bg-white/5" />
          </div>

          <div className="ml-4 w-3/4 rounded-xl bg-black/5 p-2 dark:bg-white/5">
            <div className="size-4 rounded-full bg-black/5 dark:bg-white/5" />
          </div>
        </div>
      ))}
    </div>
  );
}
