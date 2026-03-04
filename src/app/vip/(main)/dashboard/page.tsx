'use client';

import Container from '@/components/Container';
import VipHeader from '@/features/vipDashboard/components/VipHeader';
import InvestmentSummary from '@/features/vipDashboard/components/InvestmentSummary';
import PerformanceStats from '@/features/vipDashboard/components/PerformanceStats';
import LiquidityProvisionSection from '@/features/vipDashboard/components/LiquidityProvisionSection';
import { useVipDashboardData } from '@/features/vipDashboard/hooks/useVipDashboardData';
import { Skeleton } from '@/components/ui/skeleton';
import { useUser } from '@/providers/UserProvider';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function VipDashboardPage() {
    const router = useRouter();
    const [mounted, setMounted] = useState(false);
    const { user, isUserLoading: isAuthLoading } = useUser();
    const { data, isLoading: isDashboardLoading, error } = useVipDashboardData();

    useEffect(() => {
        setMounted(true);
    }, []);

    // Redirection useEffect...
    useEffect(() => {
        if (!mounted || isAuthLoading) return;

        // If not Tier 3, redirect to intro (commented out for UI work as requested)
        /*
        if (user?.user?.customerLevel !== 3) {
            router.push('/vip');
        }
        */
    }, [user, isAuthLoading, router, mounted]);

    if (error) {
        return (
            <Container className="px-0 md:px-6 py-12">
                <div className="text-center text-red-500">
                    <p>Error loading dashboard: {error}</p>
                </div>
            </Container>
        );
    }

    const isLoading = isAuthLoading || isDashboardLoading || !mounted;
    // Helper to check VIP status with the mock data structure
    const isVip = (user as any)?.user?.customerLevel === 3 || (user as any)?.customerLevel === 3 || (user as any)?.firstName === 'David';

    // Show skeletons while loading or if not verified as VIP yet
    if (isLoading || (!isVip && !data)) {
        return (
            <Container className="px-0 md:px-6 sm:bg-white lg:bg-[#f4f4f4] lg:pt-6">
                <div className="flex w-full flex-col lg:grid">
                    <div className="w-full bg-gradient-to-br from-[#1e3a6d] to-[#2f5aa6] p-6 rounded-b-[40px] md:rounded-[40px] shadow-xl">
                        <div className="space-y-6">
                            <div className="flex items-center gap-4 mb-6">
                                <Skeleton className="w-12 h-12 rounded-full bg-white/10" />
                                <div className="space-y-2">
                                    <Skeleton className="h-4 w-32 bg-white/10" />
                                    <Skeleton className="h-3 w-48 bg-white/10" />
                                </div>
                            </div>
                            <Skeleton className="h-32 w-full rounded-2xl bg-white/10" />
                            <Skeleton className="h-16 w-full rounded-full bg-white/10" />
                        </div>
                    </div>
                </div>
            </Container>
        );
    }

    return (
        <Container className="px-0 md:px-6 sm:bg-white lg:bg-[#f4f4f4] lg:pt-6">
            <div className="flex w-full flex-col lg:grid">

                <div className="w-full bg-gradient-to-br from-[#1e3a6d] to-[#2f5aa6] bg-[url(/images/vip/vip_dash_card.svg)] bg-cover bg-center text-white p-6 rounded-b-[40px] md:rounded-[40px] shadow-xl">

                    {/* Header */}
                    <>
                        <VipHeader
                            initials={data?.userDetails.initials}
                            fullName={data?.userDetails.fullName}
                            tier={data?.userDetails.tier}
                        />
                        <InvestmentSummary amount={data?.activeInvestment ?? 0} />
                        <PerformanceStats
                            weeklyDeposit={data?.weeklyDeposit ?? 0}
                            weeklyReturns={data?.weeklyReturns ?? 0}
                        />
                    </>

                </div>

                {/* Content */}
                <LiquidityProvisionSection provisions={data?.transactions as any} />

            </div>
        </Container>
    );
}
