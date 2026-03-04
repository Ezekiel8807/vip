'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { PATHS } from '@/constants/paths';
import { ArrowUpRight } from 'lucide-react';
import BackButton from './BackButton';

type TabType = 'My Referral' | 'Transactions' | 'Tasks';

const tabs: TabType[] = ['My Referral', 'Transactions', 'Tasks'];

function Referral() {
  return (
    <div className="rounded-10 flex items-center gap-2.5 bg-[rgba(255,255,255,0.10)] p-2.5">
      <div className="text-10 text-white">1.</div>
      <div className="flex items-center gap-1.5">
        <div className="grid size-9 place-content-center rounded-full bg-[#0053B4] font-medium text-white">
          DA
        </div>
        <p className="text-sm font-medium text-white">@johnru67</p>
      </div>
      <p className="ml-auto text-xs font-bold text-primary-sky">50 Points</p>
    </div>
  );
}
function Transaction() {
  return (
    <div className="rounded-10 flex items-center gap-2.5 bg-[rgba(255,255,255,0.10)] p-2.5">
      <div className="text-10 text-white">1.</div>
      <div className="grid size-9 place-content-center rounded-lg bg-[rgba(129,129,129,0.10)] font-medium">
        <ArrowUpRight size={20} className="text-primary-sky" />
      </div>
      <div>
        <p className="text-sm font-medium text-white">Redeem</p>
        <p className="text-xs text-primary-yellow">240 points</p>
      </div>
      <div className="ml-auto">
        <p className="ml-auto text-xs font-bold text-primary-sky">₦ 25,000</p>
        <p className="text-10 text-right text-tertiary-grey">Completed</p>
      </div>
    </div>
  );
}
function Task() {
  return (
    <div className="rounded-10 flex items-center gap-2.5 bg-[rgba(255,255,255,0.10)] p-2.5">
      <div className="text-10 text-white">1.</div>
      <div>
        <p className="text-sm font-medium text-white">Make 5 trades in 48 hours</p>
        <p className="text-xs text-primary-yellow">100 points</p>
      </div>
      <p className="ml-auto text-xs font-bold text-primary-sky">4/5</p>
    </div>
  );
}

const tableMap: Record<TabType, React.ReactNode> = {
  'My Referral': <Referral />,
  Transactions: <Transaction />,
  Tasks: <Task />,
};

export default function BonusesTable() {
  const [activeTab, setActiveTab] = useState<TabType>(tabs[1]);
  return (
    <div className="rounded-20 bg-primary-blue md:p-6">
      <BackButton label="List" />

      <div className="flex items-center justify-between">
        <div className="mt-5 flex items-center gap-3">
          {tabs.map((tab) => (
            <button
              type="button"
              key={tab}
              className={cn(
                'text-sm font-bold',
                activeTab === tab ? 'text-primary-sky' : 'text-support-alte'
              )}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
        <Link
          href={PATHS.bonuses.leaderboard}
          className="text-xs font-light text-primary-sky underline"
        >
          Leaderboard
        </Link>
      </div>
      <div className="mt-2.5 space-y-2">
        {new Array(10).fill(null).map(() => tableMap[activeTab])}
      </div>
    </div>
  );
}
