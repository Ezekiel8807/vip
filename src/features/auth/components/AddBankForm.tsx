'use client';

import { useState } from 'react';
import BankList from '@/components/BankList';
import { Button } from '@/components/ui/button';
import { PATHS } from '@/constants/paths';
import { useAddBankAccountMutation } from '@/features/settings/hooks/useSettings';
import { useToast } from '@/hooks/use-toast';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { useRouter } from 'nextjs-toploader/app';

export default function AddBankForm() {
  const [validatedAccountDetail, setValidatedAccountDetail] = useState<ValidatedAccount | null>(
    null
  );
  const { mutate: addBankAccount, isPending: addingBankAccount } = useAddBankAccountMutation();
  const { alertApiError } = useHandleApiError();
  const { toast } = useToast();
  const router = useRouter();

  const handleAddBank = () => {
    if (!validatedAccountDetail) return;
    const { accountName, accountNumber, bankCode, bankName } = validatedAccountDetail;

    addBankAccount(
      {
        account_number: accountNumber,
        account_name: accountName,
        bank_code: bankCode,
        bank_name: bankName,
      },
      {
        onSuccess() {
          toast({ title: 'Bank account added!' });
          router.push(PATHS.LETS_GET_YOU_VERIFIED);
        },
        onError(error) {
          alertApiError(error);
        },
      }
    );
  };

  return (
    <div>
      <BankList
        validatedAccountDetail={validatedAccountDetail}
        setValidatedAccountDetail={setValidatedAccountDetail}
      />
      <Button
        onClick={handleAddBank}
        disabled={!validatedAccountDetail}
        isLoading={addingBankAccount}
        type="button"
        className="mt-5 w-full"
      >
        Confirm
      </Button>
    </div>
  );
}
