import { cn } from '@/lib/utils';
import BonusPayLogoBlue from '@/public/images/bonuspay-logo-blue.svg';
import BonusPayLogoWhite from '@/public/images/bonuspay-logo-white.svg';
import Link from 'next/link';

interface LogoProps {
  color: 'white' | 'blue';
  className?: string;
}

export default function Logo({ color, className }: LogoProps) {
  return (
    <Link aria-label="Bpayex logo" href="/" className={cn('cursor-pointer', className)}>
      {color === 'white' ? <BonusPayLogoWhite /> : <BonusPayLogoBlue />}
    </Link>
  );
}
