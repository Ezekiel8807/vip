'use client';

import { cn } from '@/lib/utils';
import { useState } from 'react';
import Link from 'next/link';
import { PATHS } from '@/constants/paths';
import AssetsList from './AssetsList';
import Transactions from './Transactions';

type Tab = 'assets' | 'transactions';

const tabs: Tab[] = ['assets', 'transactions'];

export default function AssetsAndTransactions() {
  const [activeTab, setActiveTab] = useState<Tab>('assets');
  return (
    <div>
      <div className="flex gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={cn('text-sm font-bold capitalize', tab !== activeTab && 'text-[#A5A5A5]')}
          >
            {tab}
          </button>
        ))}
        {activeTab === 'transactions' && (
          <Link
            href={PATHS.transactionHistory}
            className="ml-auto inline-block text-xs text-primary-blue underline dark:text-primary-sky"
          >
            View more
          </Link>
        )}
      </div>

      {activeTab === 'assets' && <AssetsList />}
      <div className="max-h-[600px] overflow-y-auto">
        {activeTab === 'transactions' && <Transactions />}
      </div>
    </div>
  );
}
