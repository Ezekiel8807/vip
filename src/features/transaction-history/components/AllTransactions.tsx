'use client';

import React, { useState } from 'react';
import TransactionHistoryFull from '@/components/TransactionHistoryFull';
import { useGetTransactionsQuery } from '@/hooks/queries';

export default function AllTransactions() {
  const [filter, setFilter] = useState<TransactionFilter>({});
  const { data: transactions, status } = useGetTransactionsQuery({
    startDate: filter.startDate,
    endDate: filter.endDate,
    category: filter.category,
    asset: filter.asset,
  });

  return (
    <TransactionHistoryFull
      category="sell"
      transactionData={transactions?.data.transactions}
      status={status}
      setFilter={setFilter}
    />
  );
}
