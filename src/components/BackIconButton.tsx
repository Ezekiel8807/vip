'use client';

import { cn } from '@/lib/utils';
import { useRouter } from 'nextjs-toploader/app';
import { BiArrowBack } from 'react-icons/bi';

interface BackButtonProps {
  className?: string;
  onClick?: () => void;
}

export default function BackIconButton({ className, onClick }: BackButtonProps) {
  const router = useRouter();
  return (
    <button
      onClick={() => {
        if (onClick !== undefined) {
          onClick();
        } else {
          router.back();
        }
      }}
      type="button"
      className={cn('rounded-full p-2 transition-colors duration-200', className)}
    >
      <BiArrowBack size={20} />
      <span className="sr-only">Go Back</span>
    </button>
  );
}
