'use client';

import React, { useState } from 'react';
import TransactionHistoryFull from '@/components/TransactionHistoryFull';
import { useGetTransactionsQuery } from '@/hooks/queries';
import { useParams } from 'next/navigation';

export default function AllAssetTransactions() {
  const [filter, setFilter] = useState<TransactionFilter>({});
  const { assetName } = useParams<{ assetName: CoinType }>();
  const { data: transactions, status } = useGetTransactionsQuery({
    category: filter.category,
    asset: filter.asset || assetName,
    startDate: filter.startDate,
    endDate: filter.endDate,
    transactionType: 'wallet',
  });

  return (
    <TransactionHistoryFull
      category="wallet"
      transactionData={transactions?.data.transactions}
      status={status}
      setFilter={setFilter}
    />
  );
}
