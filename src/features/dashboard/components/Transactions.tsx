'use client';

import { useMemo, useState } from 'react';
import { useGetTransactionsQuery } from '@/hooks/queries';
import EmptyStateBg from '@/public/images/empty-state-bg.svg';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { PATHS } from '@/constants/paths';
import TransactionDetailsModal from '@/features/dashboard/components/TransactionDetailsModal';
import TransactionFilter from '@/components/TransactionFilter';
import AssetsLoader from './AssetsLoader';
import TransactionCard from './TransactionCard';

interface TransactionsProps {
  showHeaderOnMobile?: boolean;
  transactionType?: 'sell' | 'wallet';
  asset?: CoinType;
}

export default function Transactions({
  showHeaderOnMobile = false,
  transactionType,
  asset,
}: TransactionsProps) {
  const [filter, setFilter] = useState<TransactionFilter>({});
  const { data: transactions, status } = useGetTransactionsQuery({
    transactionType,
    asset: filter.asset || asset,
    startDate: filter.startDate,
    endDate: filter.endDate,
    category: filter.category,
  });

  const [selectedTransaction, setSelectedTransaction] = useState<TransactionData | null>(null);

  const content = useMemo(() => {
    if (status === 'pending') return <AssetsLoader />;

    if (!transactions?.data.transactions.length)
      return (
        <div className="flex flex-1 flex-col items-center justify-center gap-2 py-40">
          <EmptyStateBg />
          <p className="text-xl font-bold">Opps!</p>
          <p className="text-xs text-grey-3">No transactions found</p>
        </div>
      );

    return (
      <div className="mt-2 space-y-2">
        {transactions?.data.transactions.map((transaction) => (
          <TransactionCard key={transaction._id} transaction={transaction} />
        ))}
      </div>
    );
  }, [status, transactions?.data]);

  if (status === 'error')
    return (
      <div className="grid h-96 flex-col place-content-center rounded-[1.25rem] bg-white py-3 dark:bg-[#0A0A0A] sm:h-full">
        <div className="flex flex-col items-center gap-2">
          <EmptyStateBg />
          <p className="text-xl font-bold">Opps!</p>
          <p className="text-xs text-grey-3">An error occured.</p>
        </div>
      </div>
    );

  return (
    <>
      <TransactionDetailsModal
        transaction={selectedTransaction}
        open={Boolean(selectedTransaction)}
        onClose={() => setSelectedTransaction(null)}
      />

      <div className="flex h-full flex-col overflow-x-auto overflow-y-auto lg:rounded-[1.25rem] lg:bg-white lg:py-3 lg:dark:bg-[#0A0A0A]">
        <header
          className={cn(
            'items-center justify-between',
            !showHeaderOnMobile ? 'hidden lg:flex' : 'flex'
          )}
        >
          <h3 className="text-14 font-bold lg:bg-white lg:px-6 lg:dark:bg-[#0A0A0A]">
            Transactions
          </h3>

          <div className="flex items-center gap-2 lg:px-6">
            <TransactionFilter setFilter={setFilter} />
            <Link
              href={
                transactionType === 'wallet'
                  ? PATHS.walletDetails.transactionHistory(asset as CoinType)
                  : PATHS.transactionHistory
              }
              className="block text-xs text-primary-blue underline dark:text-primary-sky"
            >
              View more
            </Link>
          </div>
        </header>
        <div className="w-full overflow-x-auto overflow-y-auto lg:px-6">{content}</div>
      </div>
    </>
  );
}
