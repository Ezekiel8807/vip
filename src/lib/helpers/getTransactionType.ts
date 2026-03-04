const getTransactionType = (type?: TransactionType, category?: BaseTransactionCategory) => {
  const transactionTypeMap: Record<TransactionType, string> = {
    deposit: category === 'funding' ? 'Deposit' : 'Sell',
    payout: 'Sell',
    'swap-assets': 'Swap',
    'external-send': 'Withdraw',
    'buy-asset': 'Buy',
    'sell-asset': 'Sell',
    'internal-receive': 'Internal Transfer',
    'internal-send': 'Internal Transfer',
    'airtime-payment': 'Local Mobile Top-up',
    'bill-payment': 'Global Mobile Top-up',
  };
  return (type && transactionTypeMap?.[type]) || 'N/A';
};

export default getTransactionType;
