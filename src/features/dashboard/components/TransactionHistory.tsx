'use client';

import { useMemo, useState } from 'react';
import { useGetTransactionsQuery } from '@/hooks/queries';
import EmptyStateBg from '@/public/images/empty-state-bg.svg';
import TransactionDetailsModal from './TransactionDetailsModal';
import AssetsLoader from './AssetsLoader';
import BackIconButton from '../../../components/BackIconButton';
import TransactionCard from './TransactionCard';

export default function TransactionHistory() {
  const { data: transactions, status } = useGetTransactionsQuery({});

  const [selectedTransaction, setSelectedTransaction] = useState<TransactionData | null>(null);

  const content = useMemo(() => {
    if (status === 'pending') return <AssetsLoader />;

    return (
      <div className="w-full overflow-x-auto overflow-y-auto">
        <div className="mt-2 space-y-2">
          {transactions?.data.transactions.map((transaction) => (
            <TransactionCard key={transaction._id} transaction={transaction} />
          ))}
        </div>
      </div>
    );
  }, [status, transactions?.data]);

  if (status === 'success' && !transactions?.data.transactions.length)
    return (
      <div className="xl:primary-border mt-6 grid h-96 flex-col place-content-center rounded-[1.25rem] border bg-white px-6 py-3 dark:bg-[#121212] sm:flex-1 sm:dark:bg-[#0A0A0A]">
        <div className="flex flex-col items-center gap-2">
          <EmptyStateBg />
          <p className="text-xl font-bold">Opps!</p>
          <p className="text-xs text-grey-3">No transactions found</p>
        </div>
      </div>
    );

  if (status === 'error')
    return (
      <div className="xl:primary-border mt-6 grid h-96 flex-col place-content-center rounded-[1.25rem] border bg-white px-6 py-3 dark:bg-[#121212] sm:flex-1 sm:dark:bg-[#0A0A0A]">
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

      <div className="flex flex-1 flex-col px-6 xl:px-0">
        <div className="mt-6 flex flex-1 flex-col overflow-x-auto overflow-y-auto bg-white dark:bg-[#121212] sm:dark:bg-[#0A0A0A] xl:rounded-[1.25rem] xl:px-6 xl:py-3">
          <header className="-ml-2 -mt-2 flex items-center gap-2 pt-2">
            <BackIconButton className="hover:bg-gray-200 dark:hover:bg-gray-700" />
            <h3 className="text-14 bg-white font-bold dark:bg-[#0A0A0A]">Transaction History</h3>
          </header>
          {content}
        </div>
      </div>
    </>
  );
}
