'use client';

import { useMemo, useState } from 'react';
import EmptyStateBg from '@/public/images/empty-state-bg.svg';
import TransactionDetailsModal from '@/features/dashboard/components/TransactionDetailsModal';
import AssetsLoader from '@/features/dashboard/components/AssetsLoader';
import BackIconButton from '@/components/BackIconButton';
import dayjs from 'dayjs';
import TransactionCard from '@/features/dashboard/components/TransactionCard';

import ExportHistory from './ExportHistory';
import ExportTransactionStatement from './ExportTransactionStatement';
import TransactionFilter from './TransactionFilter';

interface TransactionHistoryProps {
  transactionData: TransactionData[] | undefined;
  status: 'success' | 'error' | 'pending';
  category: 'wallet' | 'sell';
  setFilter: (filters: TransactionFilter) => void;
}

interface GroupedTransactions {
  [key: string]: TransactionData[];
}

export default function TransactionHistory({
  transactionData,
  status,
  category,
  setFilter,
}: TransactionHistoryProps) {
  const [selectedTransaction, setSelectedTransaction] = useState<TransactionData | null>(null);

  const groupedTransactions = useMemo<GroupedTransactions>(() => {
    if (!transactionData) return {};

    return transactionData.reduce<GroupedTransactions>((acc, transaction) => {
      const date = dayjs(transaction.createdAt).format('DD MMM YYYY');
      let dateString;
      if (dayjs().diff(date, 'day') === 0) {
        dateString = 'Today';
      } else if (dayjs().diff(date, 'day') === 1) {
        dateString = 'Yesterday';
      } else {
        dateString = dayjs(date).format('DD MMM YYYY');
      }

      if (!acc[dateString]) {
        acc[dateString] = [];
      }

      acc[dateString].push(transaction);
      return acc;
    }, {});
  }, [transactionData]);

  const content = useMemo(() => {
    if (status === 'pending') return <AssetsLoader />;

    if (transactionData?.length === 0)
      return (
        <div className="flex flex-1 flex-col items-center justify-center gap-2">
          <EmptyStateBg />
          <p className="text-xl font-bold">Opps!</p>
          <p className="text-xs text-grey-3">No transactions found</p>
        </div>
      );
    return (
      <div className="mt-2 space-y-2">
        {Object.entries(groupedTransactions).map(([date, transactions]) => {
          return (
            <div key={date} className="space-y-2">
              <h3 className="text-sm font-bold">{date}</h3>
              {transactions.map((transaction) => (
                <TransactionCard key={transaction._id} transaction={transaction} />
              ))}
            </div>
          );
        })}
      </div>
    );
  }, [groupedTransactions, status, transactionData?.length]);

  if (status === 'error')
    return (
      <div className="xl:primary-border mt-6 grid h-96 flex-col place-content-center rounded-[1.25rem] border bg-white py-3 dark:bg-[#121212] sm:flex-1 sm:dark:bg-[#0A0A0A]">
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

      <div className="flex flex-1 flex-col overflow-y-auto">
        <div className="mt-6 flex flex-1 flex-col overflow-x-auto overflow-y-auto bg-white dark:bg-[#121212] sm:dark:bg-[#0A0A0A] xl:rounded-[1.25rem] xl:py-3">
          <header className="-ml-2 -mt-2 flex items-center justify-between gap-2 px-6 pt-2">
            <div className="flex items-center gap-2">
              <BackIconButton className="hover:bg-gray-200 dark:hover:bg-gray-700" />
              <h3 className="text-14 bg-white font-bold dark:bg-[#0A0A0A]">Transaction History</h3>
            </div>
            <div className="relative flex gap-2">
              <TransactionFilter setFilter={setFilter} />
              {category === 'wallet' && <ExportTransactionStatement />}
              <ExportHistory />
            </div>
          </header>
          <div className="w-full flex-1 overflow-x-auto overflow-y-auto px-6">{content}</div>
        </div>
      </div>
    </>
  );
}
