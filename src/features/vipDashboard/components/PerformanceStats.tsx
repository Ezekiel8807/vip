'use client';

import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface PerformanceStatsProps {
    weeklyDeposit: number;
    weeklyReturns: number;
}

export default function PerformanceStats({ weeklyDeposit, weeklyReturns }: PerformanceStatsProps) {
    return (
        <div className="bg-[#143660] max-w-[600px] mx-auto rounded-full flex items-center justify-between px-6 py-4 text-white shadow-inner border border-white/5">

            {/* Weekly Deposit */}
            <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#2c5fb3] flex items-center justify-center">
                    <ArrowUpRight size={16} />
                </div>
                <div>
                    <p className="text-[10px] text-blue-200 uppercase opacity-60">
                        Weekly Deposit
                    </p>
                    <p className="text-sm font-semibold">
                        ${weeklyDeposit.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </p>
                </div>
            </div>

            <div className="w-px h-8 bg-blue-400/20"></div>

            {/* Weekly Returns */}
            <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#2c5fb3] flex items-center justify-center">
                    <ArrowDownRight size={16} />
                </div>
                <div>
                    <p className="text-[10px] text-blue-200 uppercase opacity-60">
                        Weekly Returns
                    </p>
                    <p className="text-sm font-semibold">
                        {weeklyReturns}%
                    </p>
                </div>
            </div>
        </div>
    );
}
