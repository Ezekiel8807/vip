'use client';

import CopyButton from '@/components/CopyButton';
import Modal from '@/components/Modal';
import formatAmount from '@/lib/helpers/formatAmount';
import { getCoinDetails } from '@/lib/helpers/getCoinDetails';
import { useMemo } from 'react';
import { FiArrowUp, FiLoader, FiSlash } from 'react-icons/fi';
import { MdClose } from 'react-icons/md';
import { truncateTransactionId } from '@/lib/helpers/truncateTransactionId';
import { MoveRight } from 'lucide-react';
import TransactionStatus from '@/components/TransactionStatus';
import { getCoinType } from '@/lib/helpers/getCoinType';
import getTransactionType from '@/lib/helpers/getTransactionType';
import dayjs from 'dayjs';

interface TransactionDetailsProps {
  transaction: TransactionData | null;
  open: boolean;
  onClose: () => void;
}

// const getRate = (transaction: TransactionData | null): string | number | null => {
//   if (transaction?.type === 'swap-assets') {
//     return transaction?.swapRate;
//   }
//   if (
//     transaction?.type === 'sell-asset' ||
//     transaction?.type === 'payout' ||
//     transaction?.type === 'external-send' ||
//     transaction?.category === 'sell' ||
//     transaction?.type === 'internal-send'
//   ) {
//     return transaction?.rate;
//   }
//   return null;
// };

export default function TransactionDetails({
  transaction,
  open,
  onClose,
}: TransactionDetailsProps) {
  const isNaira =
    (transaction?.type === 'deposit' && transaction?.currency?.toLowerCase() === 'ngn') ||
    transaction?.type === 'payout';
  const { CoinLogo, coinNetwork } = getCoinDetails(getCoinType(transaction));

  const SwapTargetCoinLogo = useMemo(() => {
    if (transaction?.type === 'swap-assets') {
      return getCoinDetails(transaction?.swapTargetCurrency).CoinLogo;
    }
    return null;
  }, [transaction]);

  return (
    <Modal open={open} onClose={onClose}>
      <div>
        <header className="flex items-center justify-between">
          <h2 className="font-bold">Transaction Details</h2>
          <button
            onClick={onClose}
            type="button"
            className="grid size-6 place-content-center rounded-full bg-black"
          >
            <MdClose />
          </button>
        </header>
        <div className="mt-8 space-y-5 pb-5">
          <div className="rounded-10 primary-border border p-3 sm:border-none sm:p-0">
            {transaction?.type !== 'swap-assets' && (
              <div className="relative w-fit">
                <CoinLogo />
                <div className="absolute -bottom-1 right-0 rounded-full bg-white p-[2px] text-[10px]">
                  {transaction?.status === 'pending' && (
                    <FiLoader className="animate-spin dark:text-black" />
                  )}
                  {transaction?.status === 'success' && <FiArrowUp className="dark:text-black" />}
                  {transaction?.status === 'failed' && <FiSlash className="text-tertiary-red" />}
                </div>
              </div>
            )}
            {SwapTargetCoinLogo && (
              <div className="flex items-center gap-2">
                <CoinLogo />
                <MoveRight size={14} />
                <div className="relative w-fit">
                  <SwapTargetCoinLogo />
                  <div className="absolute -bottom-1 right-0 rounded-full bg-white p-[2px] text-[10px]">
                    {transaction?.status === 'pending' && (
                      <FiLoader className="animate-spin dark:text-black" />
                    )}
                    {transaction?.status === 'success' && <FiArrowUp className="dark:text-black" />}
                    {transaction?.status === 'failed' && <FiSlash className="text-tertiary-red" />}
                  </div>
                </div>
              </div>
            )}

            <p className="mt-2 capitalize leading-6 text-grey-3">
              {getTransactionType(transaction?.type, transaction?.category)}
            </p>
            {(transaction?.type === 'payout' || transaction?.type === 'deposit') && (
              <p className="text-sm font-bold">
                {!isNaira && transaction.amount}
                {isNaira && transaction.amount}
              </p>
            )}
            {transaction?.type === 'swap-assets' && (
              <div className="flex items-center gap-1 text-sm font-bold">
                {`${formatAmount(transaction.swapSourceAmount || 0)} ${transaction.swapSourceCurrency?.toUpperCase()}`}
                <MoveRight size={14} />
                {`${transaction.swapTargetAmount} ${transaction.swapTargetCurrency?.toUpperCase()}`}
              </div>
            )}
          </div>
          {transaction?.type !== 'swap-assets' && (
            <div>
              <p className="text-sm text-grey-3">Amount In USD</p>
              <p className="text-sm font-semibold">{transaction?.amountUSD}</p>
            </div>
          )}
          {/* {getRate(transaction) && transaction && (
            <div>
              <p className="text-sm text-grey-3">Rate</p>
              <p className="text-sm font-semibold">
                {formatAmount(Number(getRate(transaction)))}{' '}
                {getCoinType(transaction).toUpperCase()}
                /$
              </p>
            </div>
          )} */}
          <div>
            <p className="text-sm text-grey-3">Network</p>
            <p className="text-sm font-semibold">{coinNetwork}</p>
          </div>
          {transaction?.type === 'external-send' && (
            <div>
              <p className="text-sm text-grey-3">Receiving Address:</p>

              <div className="flex items-center gap-1">
                <p className="text-sm font-semibold">
                  {truncateTransactionId(transaction.receivingAddress || '')}
                </p>
                <CopyButton value={transaction.receivingAddress} />
              </div>
            </div>
          )}
          {transaction?.type === 'internal-send' && (
            <div>
              <p className="text-sm text-grey-3">Receiving User:</p>

              <div className="flex items-center gap-1">
                <p className="text-sm font-semibold">{transaction.internalAssetTransferTo || ''}</p>
                <CopyButton value={transaction.internalAssetTransferTo} />
              </div>
            </div>
          )}
          {transaction?.type === 'internal-receive' && (
            <div>
              <p className="text-sm text-grey-3">Sending User:</p>

              <div className="flex items-center gap-1">
                <p className="text-sm font-semibold">
                  {truncateTransactionId(transaction.internalAssetTransferFrom || '')}
                </p>
                <CopyButton value={transaction.internalAssetTransferFrom} />
              </div>
            </div>
          )}
          {(transaction?.type === 'payout' || transaction?.type === 'sell-asset') && (
            <div>
              <p className="text-sm text-grey-3">To :</p>

              <p className="text-sm font-semibold">{transaction.to.accountName}</p>
              <p className="text-sm font-semibold capitalize">
                {transaction.to.bankName?.toLowerCase()}
              </p>
              <div className="flex items-center gap-1">
                <p className="text-sm font-semibold">{transaction.to.accountNumber}</p>
                <CopyButton value={transaction.to.accountNumber} />
              </div>
            </div>
          )}
          <div>
            <p className="text-sm text-grey-3">Deposit ID</p>

            <div className="flex items-center gap-1">
              <p className="text-sm font-semibold">
                {truncateTransactionId(transaction?.txID || '')}
              </p>
              <CopyButton value={transaction?.txID} />
            </div>
          </div>
          <div>
            <p className="text-sm text-grey-3">Date & Time</p>

            <p className="text-sm font-semibold">
              {dayjs(transaction?.createdAt).format('DD MMMM YYYY, hh:mmA')}
            </p>
          </div>
          <div>
            <p className="text-sm text-grey-3">Status</p>
            <TransactionStatus status={transaction?.status} />
          </div>
        </div>
      </div>
    </Modal>
  );
}
