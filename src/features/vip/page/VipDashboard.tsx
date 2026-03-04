'use client';

import React, { useState, useEffect } from 'react';
import {
    Eye,
    ChevronRight,
    ArrowUpRight,
    ArrowDownLeft,
    Bell
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { VIP_DASHBOARD_STATS } from '../data';
import { useUser } from '@/providers/UserProvider';
import { Skeleton } from '@/components/ui/skeleton';
import Container from '@/components/Container';

export default function VipDashboard() {
    const [mounted, setMounted] = useState(false);
    const { user, isUserLoading } = useUser();

    useEffect(() => {
        setMounted(true);
    }, []);

    const { activeInvestment, weeklyDeposit, weeklyReturns } = VIP_DASHBOARD_STATS;

    const userInitials = user ? `${user.user.firstName[0]}${user.user.lastName[0]}` : 'DA';
    const fullName = user ? `${user.user.firstName} ${user.user.lastName}` : 'David Adeleke';
    const tier = user?.user?.customerLevel ? `Tier ${user.user.customerLevel}` : 'Tier 3';

    if (!mounted) return null;

    return (
        <div className="min-h-screen bg-[#f2f3f5] flex flex-col">


            {/* CONTENT SECTION */}
            <div className="flex-1 px-6 pt-12 pb-28 text-center">

                <div className="flex flex-col items-center">
                    <div className="w-28 h-28 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                        {/* <Box size={40} className="text-gray-400" /> */}
                    </div>

                    <h3 className="text-base font-semibold text-gray-700">
                        No Provision Yet
                    </h3>

                    <p className="text-sm text-gray-500 mt-2 max-w-xs">
                        Get started by initiating your first liquidity provision
                    </p>
                </div>
            </div>

            {/* FIXED BOTTOM CTA */}
            <div className="fixed bottom-6 left-0 right-0 px-6">
                <button className="w-full bg-[#0f3a70] text-white py-4 rounded-full text-sm font-semibold shadow-lg active:scale-95 transition">
                    Initiate Provision
                </button>
            </div>

        </div>
    );
}
