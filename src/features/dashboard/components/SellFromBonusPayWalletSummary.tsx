import Modal from '@/components/Modal';
import { Button } from '@/components/ui/button';
import { PATHS } from '@/constants/paths';
import { useGetUserBanksQuery } from '@/features/settings/hooks/useSettings';
import { getCoinDetails } from '@/lib/helpers/getCoinDetails';
import { Plus } from 'lucide-react';
import Link from 'next/link';
import { useMemo } from 'react';

interface SellFromBonusPayWalletSummaryProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (amount: string) => void;
  transactionData: ConfirmTransactionData;
}

export default function SellFromBonusPayWalletSummary({
  open,
  onClose,
  onConfirm,
  transactionData,
}: SellFromBonusPayWalletSummaryProps) {
  const { CoinLogo } = getCoinDetails(transactionData.currency);
  const { data: userBanks, isFetching: isFetchingUserBanks } = useGetUserBanksQuery();

  const content = useMemo(() => {
    if (isFetchingUserBanks)
      return <div className="flex items-center justify-center py-40 text-sm">Loading...</div>;

    if (userBanks?.data.userPreferredBank)
      return (
        <div className="mt-8 flex flex-col items-center justify-center gap-5 text-center">
          <div className="flex flex-col items-center justify-center gap-1">
            <CoinLogo />
            <p className="text-sm text-tertiary-placeholder">
              Sell {transactionData.currency?.toUpperCase()}
            </p>
            <div className="text-sm font-bold">
              {transactionData.amount} {transactionData.currency?.toUpperCase()}
            </div>
          </div>
          <div>
            <p className="text-sm text-tertiary-placeholder">Amount in USD</p>
            <p className="text-sm font-semibold">{transactionData.amountUSD.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-sm text-tertiary-placeholder">Rate (NGN/$)</p>
            <p className="text-sm font-semibold">{transactionData?.rate?.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-sm text-tertiary-placeholder">Bank destination</p>
            <p className="text-sm font-semibold">
              {userBanks?.data.userPreferredBank?.account_number}{' '}
              {userBanks?.data.userPreferredBank?.bank_name}
              <br /> {userBanks?.data.userPreferredBank?.account_name}
            </p>
          </div>
          <hr className="w-full" />
          <div>
            <p className="text-sm text-tertiary-placeholder">Amount to receive</p>
            <p className="text-xl font-bold">₦{transactionData.amountNGN.toLocaleString()} </p>
          </div>
          <Button
            onClick={() => {
              onConfirm(transactionData.amount.toString());
            }}
            className="mt-3 w-full"
          >
            Confirm
          </Button>
        </div>
      );

    return (
      <div className="flex flex-col items-center justify-center gap-3 px-4 py-40 text-center text-sm text-grey-3">
        No bank details added.
        <Link
          href={PATHS.banksDetails}
          className="mx-auto flex w-fit items-center gap-1 text-sm font-bold text-primary-sky hover:underline"
        >
          <Plus size={14} /> <span>Add New Bank</span>
        </Link>
      </div>
    );
  }, [
    CoinLogo,
    isFetchingUserBanks,
    onConfirm,
    transactionData.amount,
    transactionData.amountUSD,
    transactionData.amountNGN,
    transactionData.currency,
    transactionData?.rate,
    userBanks?.data.userPreferredBank,
  ]);
  return (
    <Modal open={open} onClose={onClose}>
      <h4 className="font-bold">Review</h4>
      {content}
    </Modal>
  );
}
