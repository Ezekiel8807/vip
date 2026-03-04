'use client';

import { PATHS } from '@/constants/paths';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface Tab {
  label: 'Personal' | 'Business';
  href: string;
}

const tabs: Tab[] = [
  { label: 'Personal', href: PATHS.banksDetails },
  { label: 'Business', href: PATHS.businessBankDetails },
];

export default function Tabs() {
  const pathname = usePathname();

  return (
    <div className="inline-flex rounded-xl bg-off-white p-2 dark:bg-[#0A0A0A] sm:dark:bg-[#121212]">
      {tabs.map((tab) => {
        const isActive = (tabHref: string) => {
          if (tab.label === 'Personal')
            return pathname.startsWith(tabHref) && !pathname.includes(PATHS.businessBankDetails);
          return pathname.startsWith(tabHref);
        };

        return (
          <Link
            href={tab.href}
            key={tab.href}
            type="button"
            className={cn(
              'rounded-lg px-6 py-2 text-center text-sm font-medium capitalize',
              isActive(tab.href) && 'bg-primary-blue text-white'
            )}
          >
            {tab.label} Bank Details
          </Link>
        );
      })}
    </div>
  );
}
