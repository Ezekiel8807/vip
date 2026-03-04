import { QUERY_KEYS } from '@/constants/queryKeys';
import { useSelectPreferredAccountMutation } from '@/features/settings/hooks/useSettings';
import { useToast } from '@/hooks/use-toast';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { cn } from '@/lib/utils';
import { useQueryClient } from '@tanstack/react-query';
import { LoaderCircle } from 'lucide-react';

interface UserBankCardProps {
  bankDetails: UserBank;
  isPreferredBank: boolean;
}

export default function UserBankCard({ bankDetails, isPreferredBank }: UserBankCardProps) {
  const { mutate: selectPreferredBank, isPending: isSelectingBank } =
    useSelectPreferredAccountMutation();
  const { alertApiError } = useHandleApiError();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const handleSelectPreferredBank = () => {
    if (isPreferredBank) return;
    selectPreferredBank(bankDetails._id, {
      onSuccess() {
        queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.getUserBanks] });
        toast({
          title: `${bankDetails.account_name} (${bankDetails.bank_name}) selected as preferred bank`,
          description: 'Click continue to proceed',
        });
      },
      onError(error) {
        alertApiError(error);
      },
    });
  };

  return (
    <button
      type="button"
      onClick={handleSelectPreferredBank}
      className={cn(
        'rounded-10 flex w-full gap-2.5 bg-white p-2.5 dark:bg-[#0A0A0A]',
        isSelectingBank && 'animate-pulse',
        isPreferredBank
          ? 'cursor-default border border-primary-blue !bg-[#87BFFF1F]/[12%]'
          : 'primary-border cursor-pointer border'
      )}
    >
      <div className="size-5">
        {isSelectingBank ? (
          <LoaderCircle size={14} className="animate-spin text-grey-2" />
        ) : (
          <input type="radio" checked={isPreferredBank} readOnly />
        )}
      </div>
      <div>
        <p
          className={cn(
            'text-left font-medium text-black/90 dark:text-white/90',
            isPreferredBank && 'text-primary-blue dark:text-white'
          )}
        >
          {bankDetails.account_number} ({bankDetails.isBusinessAccount ? 'Business' : 'Personal'})
        </p>
        <p
          className={cn('text-left text-xs capitalize text-grey-3', {
            'text-grey-3 dark:text-white/80': isPreferredBank,
          })}
        >
          {bankDetails.bank_name.toLowerCase()}
        </p>
        <p
          className={cn('text-left text-xs capitalize text-grey-3', {
            'text-grey-3 dark:text-white/80': isPreferredBank,
          })}
        >
          {bankDetails.account_name.toLowerCase()}
        </p>
      </div>
    </button>
  );
}
