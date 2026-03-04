'use client';

import { ArrowRight } from 'lucide-react';

interface InvestmentSummaryProps {
    amount: number;
}

export default function InvestmentSummary({ amount }: InvestmentSummaryProps) {
    return (
        <div className="bg-[url(/images/vip/dash_inner.svg)] bg-cover bg-center bg-[#163d70] rounded-2xl p-5 relative mb-6 text-white overflow-hidden shadow-lg border border-white/5">

            <div className="flex justify-between items-start relative z-10">
                <div>
                    <p className="text-[11px] text-blue-200 uppercase tracking-wide opacity-70">
                        Active Investments
                    </p>

                    <h1 className="text-2xl font-bold mt-2">
                        ${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </h1>
                </div>

                <button className="text-xs text-blue-200 flex items-center underline gap-1 hover:text-white transition-colors">
                    View Earnings
                    <ArrowRight size={14} />
                </button>
            </div>

            <span className="absolute right-5 bottom-5 text-xs text-blue-200 opacity-60">
                USD
            </span>
        </div>
    );
}
