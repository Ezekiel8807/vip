'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import BackButton from './BackButton';

type TabType = 'Overall' | 'This Month' | 'This Week';

const tabs: TabType[] = ['Overall', 'This Month', 'This Week'];

export default function BonusesTable() {
  const [activeTab, setActiveTab] = useState<TabType>(tabs[1]);
  return (
    <div className="rounded-20 mt-8 bg-primary-blue md:p-6">
      <BackButton label="Leaderboard" />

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
      </div>
      <div className="mt-2.5 space-y-2">
        {new Array(10).fill(null).map((_, index) => (
          <div
            key={String(index + 1)}
            className="rounded-10 flex items-center gap-2.5 bg-[rgba(255,255,255,0.10)] p-2.5"
          >
            <div className="text-10 text-white">1.</div>
            <div className="flex items-center gap-1.5">
              <div className="grid size-9 place-content-center rounded-full bg-[#0053B4] font-medium text-white">
                DA
              </div>
              <p className="text-sm font-medium text-white">@johnru67</p>
            </div>
            <p className="ml-auto text-xs font-bold text-primary-sky">938394 Points</p>
          </div>
        ))}
      </div>
    </div>
  );
}
