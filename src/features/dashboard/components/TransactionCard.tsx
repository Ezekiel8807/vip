import TransactionDetailsModal from '@/features/dashboard/components/TransactionDetailsModal';
import { getCoinDetails } from '@/lib/helpers/getCoinDetails';
import getTransactionType from '@/lib/helpers/getTransactionType';
import { truncateTransactionId } from '@/lib/helpers/truncateTransactionId';
import { cn } from '@/lib/utils';
import { MoveRight } from 'lucide-react';
import { useState } from 'react';
import { FiArrowUp, FiLoader, FiSlash } from 'react-icons/fi';

interface TransactionCardProps {
  transaction: TransactionData;
}

export const getCoinType = (transaction: TransactionData | null): CoinType => {
  if (!transaction) return 'btc';

  switch (transaction.type) {
    case 'swap-assets':
      return transaction.swapSourceCurrency;
    case 'payout':
      return transaction.currency;
    case 'deposit':
      return transaction.currency;
    case 'external-send':
      return transaction.currency;
    case 'buy-asset':
      return transaction.currency;
    case 'sell-asset':
      return transaction.currency;
    case 'internal-receive':
      return transaction.currency;
    case 'internal-send':
      return transaction.currency;
    case 'airtime-payment':
      return transaction.currency;
    case 'bill-payment':
      return transaction.currency;
    default:
      return 'btc';
  }
};

export default function TransactionCard({ transaction }: TransactionCardProps) {
  const [showModal, setShowModal] = useState<boolean>(false);
  const isNaira =
    (transaction.type === 'deposit' && transaction?.currency?.toLowerCase() === 'ngn') ||
    transaction.type === 'payout';

  const isDeduct =
    transaction.type === 'external-send' ||
    transaction.type === 'payout' ||
    transaction.type === 'sell-asset' ||
    transaction.type === 'internal-send' ||
    transaction.type === 'airtime-payment' ||
    transaction.type === 'bill-payment';
  const { CoinLogo } = getCoinDetails(getCoinType(transaction));

  return (
    <>
      <TransactionDetailsModal
        transaction={transaction}
        open={showModal}
        onClose={() => setShowModal(false)}
      />
      <div
        key={transaction._id}
        role="button"
        tabIndex={0}
        onKeyDown={() => {}}
        onClick={() => setShowModal(true)}
        className="primary-border flex items-center justify-between gap-3 rounded-[0.625rem] border p-2.5"
      >
        <div className="grid grid-cols-[1fr,auto] gap-2">
          <div className="relative">
            <CoinLogo />
            <div className="absolute -bottom-1 right-0 rounded-full bg-white p-[2px] text-[10px]">
              {transaction.status === 'pending' && (
                <FiLoader className="animate-spin dark:text-black" />
              )}
              {transaction.status === 'success' && <FiArrowUp className="dark:text-black" />}
              {transaction.status === 'failed' && <FiSlash className="text-tertiary-red" />}
            </div>
          </div>
          <div className="self-center truncate">
            <div className="text-sm font-semibold capitalize">
              {transaction.type !== 'swap-assets' &&
                getTransactionType(transaction.type, transaction.category)}
              {transaction.type === 'swap-assets' && (
                <div className="flex items-center gap-1.5">
                  {transaction.swapSourceCurrency?.toUpperCase()} <MoveRight size={14} />
                  {transaction.swapTargetCurrency?.toUpperCase()}
                </div>
              )}
            </div>
            <div className="gap-2 text-xs text-tertiary-placeholder">
              {/* {transaction.type !== 'swap-assets' && getCoinType(transaction).toUpperCase()} */}
              {transaction.type === 'swap-assets' &&
                getTransactionType(transaction.type, transaction.category)}
              {transaction.type === 'external-send' && (
                <span>To: {truncateTransactionId(transaction.receivingAddress)}</span>
              )}
              {transaction.type === 'internal-send' && (
                <span>To: {truncateTransactionId(transaction.internalAssetTransferTo)}</span>
              )}
              {transaction.type === 'internal-receive' && (
                <span>From: {truncateTransactionId(transaction.internalAssetTransferFrom)}</span>
              )}
              {(transaction.type === 'payout' || transaction.type === 'sell-asset') && (
                <div className="truncate">
                  To:{' '}
                  {`...${transaction.to.accountNumber.slice(-4)} ${transaction.to.bankName.split(' ').slice(0, 2).join(' ')}`}
                </div>
              )}
              {(transaction.type === 'deposit' || transaction.type === 'airtime-payment') &&
                transaction.currency === 'ngn' && <span>Naira Wallet</span>}
              {transaction.type === 'deposit' && transaction.category === 'sell' && (
                <span>{getCoinType(transaction).toUpperCase()}/NGN</span>
              )}
            </div>
          </div>
        </div>
        <div
          className={cn('flex flex-col items-end justify-between gap-2', {
            'text-[#EB4335]': isDeduct,
            'text-tertiary-green': !isDeduct,
          })}
        >
          {transaction.type !== 'swap-assets' && (
            <>
              {isNaira && (
                <div className="whitespace-nowrap text-right text-xs font-bold">
                  {transaction.status === 'success' && <span>{isDeduct ? '-' : '+'} </span>}
                  {transaction.status === 'failed' || transaction.status === 'pending' ? (
                    <span
                      className={cn(
                        transaction.status === 'failed' && 'text-[#EB4335]',
                        transaction.status === 'pending' && 'text-yellow-500'
                      )}
                    >
                      {transaction.status}
                    </span>
                  ) : (
                    transaction.amount.toLocaleString()
                  )}
                </div>
              )}

              {!isNaira && (
                <div className="whitespace-nowrap text-right text-xs font-bold">
                  {isDeduct ? '-' : '+'}
                  {!isNaira && `${transaction.amount} ${getCoinType(transaction)?.toUpperCase()}`}
                </div>
              )}
            </>
          )}
          {transaction.type === 'swap-assets' && (
            <div className="flex items-center gap-1.5 text-right text-xs font-bold">
              {transaction.swapSourceAmount}
              <MoveRight size={14} />
              {transaction.swapTargetAmount}
            </div>
          )}
          {/* <TransactionStatus status={transaction.status} /> */}
        </div>
      </div>
    </>
  );
}
