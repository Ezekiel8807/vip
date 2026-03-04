'use client';

import BankList from '@/components/BankList';
import { Button } from '@/components/ui/button';
import { PATHS } from '@/constants/paths';
import { useAddBankAccountMutation } from '@/features/settings/hooks/useSettings';
import { useToast } from '@/hooks/use-toast';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { useRouter } from 'nextjs-toploader/app';
import { useState } from 'react';

export default function AddPersonalAccount() {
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
          router.push(PATHS.banksDetails);
        },
        onError(error) {
          alertApiError(error);
        },
      }
    );
  };
  return (
    <div className="mt-4 space-y-10">
      <BankList
        validatedAccountDetail={validatedAccountDetail}
        setValidatedAccountDetail={setValidatedAccountDetail}
      />
      <Button
        onClick={handleAddBank}
        disabled={!validatedAccountDetail}
        isLoading={addingBankAccount}
        type="button"
        className="mx-auto mt-12 block w-full max-w-[19.938rem] xl:mt-0"
      >
        Confirm
      </Button>
    </div>
  );
}
