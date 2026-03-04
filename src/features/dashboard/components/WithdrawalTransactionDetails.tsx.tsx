import { Button } from '@/components/ui/button';
import { getCoinDetails } from '@/lib/helpers/getCoinDetails';
import { truncateTransactionId } from '@/lib/helpers/truncateTransactionId';
import { FiArrowUpRight } from 'react-icons/fi';

interface WithdrawalTransactionDetailsProps {
  onClose: () => void;
  onConfirm: () => void;
  selectedWithdrawalType?: 'external' | 'username' | 'default-bank' | null;
  withdrawalDetails: ConfirmTransactionData & {
    network: AssetNetworkValue;
    coin: CoinType;
    address?: string;
    username?: string;
    recipientFullname?: string;
    gasFee?: GasFee;
    total?: number;
    transferNote?: string;
  };
}

export default function WithdrawalTransactionDetails({
  onClose,
  onConfirm,
  withdrawalDetails,
  selectedWithdrawalType,
}: WithdrawalTransactionDetailsProps) {
  const coinDetails = getCoinDetails(withdrawalDetails.coin);

  return (
    <div className="space-y-2">
      <div className="rounded-10 primary-border border p-3">
        <div className="relative w-fit">
          <coinDetails.CoinLogo />
          <div className="absolute -bottom-1 right-0 rounded-full border-[2.5px] border-white bg-white text-[8px]">
            <FiArrowUpRight className="rounded-full bg-tertiary-green text-white" />
          </div>
        </div>
        <p className="text-sm text-grey-3">
          Withdraw {withdrawalDetails.coin.toUpperCase()} ({coinDetails.coinNetwork})
        </p>
        <p className="text-sm font-bold leading-6">
          {withdrawalDetails.amount} {withdrawalDetails.coin.toUpperCase()}
        </p>
      </div>

      <ul className="space-y-2">
        <li>
          <p className="text-sm text-grey-3">Amount in USD</p>
          <p className="text-sm font-semibold leading-6">
            ${withdrawalDetails.amountUSD.toLocaleString()}
          </p>
        </li>
        <li>
          <p className="text-sm text-grey-3">Withdraw to:</p>
          <div className="text-sm font-semibold leading-6">
            {withdrawalDetails.address ? (
              <span>{truncateTransactionId(withdrawalDetails.address)}</span>
            ) : (
              <>
                <span>{`@${withdrawalDetails.username}`}</span>{' '}
                <span>({withdrawalDetails.recipientFullname})</span>
              </>
            )}
          </div>
        </li>

        {selectedWithdrawalType !== 'username' && (
          <>
            <li>
              <p className="text-sm text-grey-3">Network:</p>
              <p className="text-sm font-semibold leading-6">{withdrawalDetails.network}</p>
            </li>

            <li>
              <p className="text-sm text-grey-3">Transaction Fees:</p>
              <p className="text-sm font-semibold leading-6">
                {(withdrawalDetails?.gasFee && withdrawalDetails?.gasFee.bpayexGasFee) || 0}{' '}
                {withdrawalDetails.coin.toUpperCase()}
              </p>
            </li>
          </>
        )}
      </ul>

      <div className="flex flex-col gap-y-4">
        <div className="rounded-10 primary-border border p-3">
          <p className="text-sm text-grey-3">You will receive</p>
          <p className="text-xl font-extrabold leading-6">
            {withdrawalDetails.amount} {withdrawalDetails.coin.toUpperCase()}
          </p>
        </div>

        {withdrawalDetails.transferNote && (
          <div className="w-full border border-x-white/10 py-2">
            <p className="text-sm text-grey-3">Transfer Note:</p>
            <p className="text-sm leading-6">{withdrawalDetails.transferNote}</p>
          </div>
        )}
      </div>

      <div className="flex justify-end gap-2.5">
        <Button
          onClick={onClose}
          variant="off-white"
          className="mt-5 hidden w-full sm:block sm:w-[10.063rem]"
        >
          Cancel
        </Button>
        <Button onClick={() => onConfirm()} className="mt-5 block w-full sm:w-[10.063rem]">
          Continue
        </Button>
      </div>
    </div>
  );
}
