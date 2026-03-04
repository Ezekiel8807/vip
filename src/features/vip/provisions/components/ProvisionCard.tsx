'use client';

import React from 'react';
import { VipTransaction } from '@/features/vip/data';

interface ProvisionCardProps {
    item: VipTransaction;
}

const ProvisionCard = ({ item }: ProvisionCardProps) => {
    const isEarned = item.type === 'Earned';

    return (
        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow mb-3 last:mb-0">
            <div className="flex justify-between items-start mb-1">
                <h3 className="text-lg font-black text-slate-900">{item.type}</h3>
                <span className={`text-lg font-black ${isEarned ? 'text-[#10B981]' : 'text-slate-900'}`}>
                    {isEarned ? `+ $${item.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}USDT` : `${item.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })} USDT`}
                </span>
            </div>
            <div className="flex justify-between items-end">
                <div className="flex items-center gap-2 text-sm text-slate-500 font-bold">
                    <span>{item.date}</span>
                    <span className="text-slate-300">•</span>
                    <span>Rate {item.rate}%</span>
                </div>
                <span className="text-slate-400 text-sm font-bold">
                    {item.status}
                </span>
            </div>
        </div>
    );
};

export default ProvisionCard;
