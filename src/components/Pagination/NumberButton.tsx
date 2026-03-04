import { cn } from '@/lib/utils';

interface NumberButtonProps {
  label: string;
  currentPage: number;
  setCurrentPage: (value: string) => void;
}

export default function NumberButton({ label, currentPage, setCurrentPage }: NumberButtonProps) {
  return (
    <button
      type="button"
      onClick={() => setCurrentPage(label)}
      className={cn(
        `flex h-[27px] w-[27px] items-center justify-center rounded-[6px] text-xs font-[450] leading-tight`,
        label === String(currentPage)
          ? 'bg-primary-blue text-white'
          : 'primary-border border text-grey-3'
      )}
    >
      {label}
    </button>
  );
}
