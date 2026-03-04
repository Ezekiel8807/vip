import { NextResponse } from 'next/server';
import { VIP_DASHBOARD_STATS, VIP_TRANSACTIONS, VIP_TOTAL_EARNINGS } from '@/features/vip/data';

export async function GET() {
    // Simulating a delay for the "fetching" effect
    await new Promise((resolve) => setTimeout(resolve, 800));

    const vipData = {
        activeInvestment: VIP_DASHBOARD_STATS.activeInvestment,
        weeklyDeposit: VIP_DASHBOARD_STATS.weeklyDeposit,
        weeklyReturns: VIP_DASHBOARD_STATS.weeklyReturns,
        totalEarnings: VIP_TOTAL_EARNINGS.amount,
        currency: VIP_TOTAL_EARNINGS.currency,
        transactions: VIP_TRANSACTIONS,
        userDetails: {
            initials: 'DA',
            fullName: 'David Adeleke',
            tier: 'VIP MEMBER'
        }
    };

    return NextResponse.json(vipData);
}
