import { cn } from '@/lib/utils';
import EmptyStateBg from '@/public/images/empty-state-bg.svg';

interface EmptyStateProps {
  text: string;
  className?: string;
}

export default function EmptyState({ text, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex h-full min-h-96 flex-col items-center justify-center text-xs text-grey-3',
        className
      )}
    >
      <EmptyStateBg />
      {text}
    </div>
  );
}
