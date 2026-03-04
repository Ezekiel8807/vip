export interface VipTransaction {
    id: number | string;
    type: 'Deposit' | 'Earned';
    date: string;
    rate: number;
    amount: number;
    status: 'Active' | 'Completed';
}

export const VIP_DASHBOARD_STATS = {
    activeInvestment: 25567.00,
    weeklyDeposit: 45000.00,
    weeklyReturns: 4,
};

export const VIP_TOTAL_EARNINGS = {
    amount: 95675.0,
    currency: 'USDT',
    totalDeposit: 125500,
    percentage: 8,
};

export const VIP_TRANSACTIONS: VipTransaction[] = [
    { id: 1, type: 'Earned', amount: 34789.09, date: 'Jan 07, 2026', rate: 3, status: 'Completed' },
    { id: 2, type: 'Earned', amount: 34789.09, date: 'Jan 07, 2026', rate: 3, status: 'Completed' },
    { id: 3, type: 'Earned', amount: 25789.09, date: 'Jan 07, 2026', rate: 2, status: 'Completed' },
];

export const VIP_PROVISIONS = [
    {
        title: 'Today',
        items: [
            { id: '1', type: 'Deposit', date: 'Jan 02, 2026', rate: 2, amount: 45500.90, status: 'Active' },
            { id: '2', type: 'Deposit', date: 'Jan 07, 2026', rate: 2, amount: 35500.90, status: 'Active' },
            { id: '3', type: 'Earned', date: 'Jan 06, 2026', rate: 3, amount: 34789.09, status: 'Completed' },
            { id: '4', type: 'Earned', date: 'Jan 05, 2026', rate: 3, amount: 45789.09, status: 'Completed' },
        ] as VipTransaction[]
    },
    {
        title: 'Yesterday',
        items: [
            { id: '5', type: 'Earned', date: 'Dec 07, 2026', rate: 3, amount: 45789.09, status: 'Completed' },
            { id: '6', type: 'Deposit', date: 'Dec 12, 2026', rate: 2, amount: 25500.90, status: 'Active' },
            { id: '7', type: 'Earned', date: 'Jan 01, 2026', rate: 3, amount: 45789.09, status: 'Completed' },
            { id: '8', type: 'Deposit', date: 'Dec 23, 2026', rate: 2, amount: 25500.90, status: 'Active' },
        ] as VipTransaction[]
    }
];
