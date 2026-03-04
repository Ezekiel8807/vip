'use client';

import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CopyButtonProps {
  value?: string;
  className?: string;
  buttonClassName?: string;
  children?: React.ReactNode;
}

export default function CopyButton({
  value,
  className,
  buttonClassName,
  children,
}: CopyButtonProps) {
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const handleClick = () => {
    if (value) {
      setIsCopied(true);
      window.navigator.clipboard.writeText(value);
      setTimeout(() => setIsCopied(false), 3000);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn('flex items-center gap-2', buttonClassName)}
    >
      {children}
      {value && !isCopied && <Copy className={className} size={16} />}
      {value && isCopied && <Check className="text-green-500" size={16} />}
      <span className="sr-only">{isCopied ? 'Copied' : 'Copy'}</span>
    </button>
  );
}
