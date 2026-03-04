'use client';

import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Container from "@/components/Container";
import { VIP_TRANSACTIONS, VIP_TOTAL_EARNINGS } from '@/features/vip/data';

export default function VipTransactions() {
    const router = useRouter();
    const transactions = VIP_TRANSACTIONS;
    const { amount: totalEarnings, currency, totalDeposit, percentage } = VIP_TOTAL_EARNINGS;

    return (
        <Container className="bg-white min-h-screen px-0 lg:px-6">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-6 sticky top-0 bg-white z-10">
                <button
                    onClick={() => router.back()}
                    className="p-2 -ml-2 hover:bg-slate-100 rounded-full transition-colors"
                >
                    <ArrowLeft size={24} className="text-slate-900" />
                </button>
                <h1 className="text-xl font-black text-slate-900 absolute left-1/2 -translate-x-1/2">
                    Deposits
                </h1>
                <div className="w-10"></div> {/* Spacer for symmetry */}
            </div>

            {/* Total Earnings Section */}
            <div className="flex flex-col items-center justify-center py-10 px-6 text-center">
                <span className="text-sm font-bold text-slate-900 mb-4">Total Earnings</span>
                <div className="flex items-baseline justify-center gap-1 mb-3">
                    <span className="text-4xl font-black text-slate-900">$</span>
                    <span className="text-5xl font-black text-slate-900 tracking-tighter">+{totalEarnings.toLocaleString()}</span>
                    <span className="text-2xl font-black text-slate-900">{currency}</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold">
                    <span className="text-slate-900">Total Deposit:</span>
                    <span className="text-slate-900 font-black">${totalDeposit.toLocaleString()}{currency}</span>
                    <span className="text-slate-400 mx-1">•</span>
                    <span className="text-slate-900">Percentage:</span>
                    <span className="text-green-600 font-extrabold">{percentage}%</span>
                </div>
            </div>

            {/* Transaction List */}
            <div className="flex flex-col gap-4 px-6 pb-20 max-w-2xl mx-auto w-full">
                {transactions.map((tx) => (
                    <div
                        key={tx.id}
                        className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow"
                    >
                        <div className="flex justify-between items-start mb-1">
                            <h3 className="text-lg font-black text-slate-900">Earnings</h3>
                            <span className="text-[#10B981] font-black text-lg">
                                + ${tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}USDT
                            </span>
                        </div>
                        <div className="flex justify-between items-end">
                            <div className="flex items-center gap-2 text-sm text-slate-500 font-bold">
                                <span>{tx.date}</span>
                                <span className="text-slate-300">•</span>
                                <span>Rate {tx.rate}%</span>
                            </div>
                            <span className="text-slate-400 text-sm font-bold">
                                {tx.status}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </Container>
    );
}
