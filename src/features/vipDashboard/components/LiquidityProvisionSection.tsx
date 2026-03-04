'use client';

import React from 'react';
import ProvisionCard from '@/features/vip/provisions/components/ProvisionCard';
import { ProvisionData } from '@/features/vip/dashboard/shared/types';
import Link from 'next/link';
import EmptyStateBg from '@/public/images/empty-state-bg.svg';

interface LiquidityProvisionSectionProps {
    provisions?: ProvisionData[];
    onInitiate?: () => void;
}

export default function LiquidityProvisionSection({ provisions = [], onInitiate }: LiquidityProvisionSectionProps) {
    const hasProvisions = provisions && provisions.length > 0;

    if (!hasProvisions) {
        return (
            <>
                <div className="flex-1 px-6 pt-12 pb-28 text-center">
                    <div className="flex flex-col items-center">
                        <div className=" bg-gray-100 rounded-full flex items-center justify-center mb-6"> <EmptyStateBg /> </div>
                        <h3 className="text-base font-semibold text-gray-700"> No Provision Yet </h3>
                        <p className="text-sm text-gray-500 mt-2 max-w-xs"> Get started by initiating your first liquidity provision </p>
                        {/* Desktop FIXED BOTTOM CTA */}
                        <div className="hidden md:block px-2 py-6">
                            <Link href="/vip/setup-provision">
                                <button className="w-[200px] bg-[#0f3a70] text-white py-4 rounded-full text-sm font-semibold shadow-lg active:scale-95 transition"> Initiate Provision </button>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* FIXED BOTTOM CTA */}
                <div className="md:hidden relative bottom-0 left-0 right-0 px-6">
                    <Link href="/vip/setup-provision">
                        <button className="w-full bg-[#0f3a70] text-white py-4 rounded-full text-sm font-semibold shadow-lg active:scale-95 transition"> Initiate Provision </button>
                    </Link>
                </div>
            </>
        );
    }

    return (
        <div className="flex-1 px-6 pt-8 pb-28 bg-white">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-black text-slate-900 tracking-tight">Recent Provisions</h2>
                <Link href="/vip/provisions" className="text-[#0f3a70] text-sm font-bold hover:underline">
                    View All
                </Link>
            </div>

            <div className="space-y-4">
                {provisions.map((provision: { id: React.Key | null | undefined; }) => (
                    <ProvisionCard key={provision.id} item={provision as any} />
                ))}
            </div>

            {/* Mobile Bottom CTA */}
            <div className="md:hidden mt-8">
                <Link href="/vip/setup-provision">
                    <button className="w-full bg-[#0f3a70] text-white py-4 rounded-full text-base font-black shadow-lg active:scale-[0.98] transition-all">
                        Initiate Provision
                    </button>
                </Link>
            </div>

            {/* Float Action Button for Mobile when list exists */}
            {/* <div className="md:hidden fixed bottom-6 right-6 z-50">
                <Link href="/vip/setup-provision">
                    <button className="w-14 h-14 bg-[#0f3a70] text-white rounded-full flex items-center justify-center shadow-2xl active:scale-95 transition">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                    </button>
                </Link>
            </div> */}
        </div>
    );
}
