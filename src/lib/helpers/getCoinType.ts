export const getCoinType = (transaction: TransactionData | null): CoinType => {
  if (!transaction) return 'btc';

  switch (transaction.type) {
    case 'swap-assets':
      return transaction.swapSourceCurrency;
    case 'payout':
      return transaction.assetCurrency;
    case 'deposit':
      return transaction.currency;
    case 'external-send':
      return transaction.currency;
    case 'buy-asset':
      return transaction.currency;
    case 'internal-send':
      return transaction.currency;
    case 'internal-receive':
      return transaction.currency;
    case 'airtime-payment':
      return transaction.currency;
    case 'bill-payment':
      return transaction.currency;
    default:
      return 'btc';
  }
};
