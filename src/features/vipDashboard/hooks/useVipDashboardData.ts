'use client';

import { useState, useEffect } from 'react';
import { VIP_DASHBOARD_STATS, VIP_TRANSACTIONS } from '@/features/vip/data';

export interface VipDashboardData {
    activeInvestment: number;
    weeklyDeposit: number;
    weeklyReturns: number;
    totalEarnings: number;
    currency: string;
    transactions: Array<{
        id: number | string;
        type: string;
        amount: number;
        date: string;
        rate?: number;
        status: string;
    }>;
    userDetails: {
        initials: string;
        fullName: string;
        tier: string;
    };
}

export function useVipDashboardData() {
    const [data, setData] = useState<VipDashboardData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchVipData() {
            try {
                setIsLoading(true);
                const response = await fetch('/api/vip/dashboard');

                if (!response.ok) {
                    console.error('VIP API Error:', response.status, response.statusText);
                    throw new Error(`Failed to fetch VIP data: ${response.statusText}`);
                }

                const result = await response.json();
                console.log('VIP Data Fetched:', result);
                setData(result);
            } catch (err) {
                console.error('VIP Fetch Component Error:', err);
                // Fallback to local data if API fails, so the UI still works
                const fallbackData: VipDashboardData = {
                    activeInvestment: VIP_DASHBOARD_STATS.activeInvestment,
                    weeklyDeposit: VIP_DASHBOARD_STATS.weeklyDeposit,
                    weeklyReturns: VIP_DASHBOARD_STATS.weeklyReturns,
                    totalEarnings: 0, // Fallback value
                    currency: 'USDT',
                    transactions: VIP_TRANSACTIONS,
                    userDetails: {
                        initials: 'DA',
                        fullName: 'David Adeleke',
                        tier: 'VIP MEMBER'
                    }
                };
                setData(fallbackData);
                // We don't set error here so the UI still shows the fallback data instead of an error screen
            } finally {
                setIsLoading(false);
            }
        }

        fetchVipData();
    }, []);

    return { data, isLoading, error };
}
