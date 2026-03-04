'use client';

import { useCallback, useMemo } from 'react';
import {
  useDeleteBankAccountMutation,
  useGetUserBankQuery,
  useGetUserBanksQuery,
  useSelectPreferredAccountMutation,
} from '@/features/settings/hooks/useSettings';
import { useParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { useToast } from '@/hooks/use-toast';
import { useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/constants/queryKeys';
import { PATHS } from '@/constants/paths';
import Container from '@/components/Container';
import SectionHeader from '@/components/SectionHeader';
import BankDetailsCard from '@/features/settings/components/BankDetailsCard';
import BankDetailsCardLoader from '@/features/settings/components/BankDetailsCardLoader';
import capitalizeFirst from '@/lib/helpers/capitalizeFirst';

export default function EditBankAccount() {
  const { bankAccountId } = useParams<{ bankAccountId: string }>();
  const { data: bankDetails, status: bankDetailsStatus } = useGetUserBankQuery(bankAccountId);
  const { data: userBanks, status: userBanksStatus } = useGetUserBanksQuery();
  const { mutate: selectPreferredBank, isPending: isSelectingPreferredBank } =
    useSelectPreferredAccountMutation();
  const { mutate: deleteBankAccount, isPending: isDeletingBankAccount } =
    useDeleteBankAccountMutation();
  const { alertApiError } = useHandleApiError();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const router = useRouter();

  const handleSelectPreferredBank = useCallback(() => {
    if (!bankDetails) return;
    selectPreferredBank(bankDetails?.data._id as string, {
      onSuccess() {
        queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.getUserBanks] });
        toast({
          title: `${capitalizeFirst(bankDetails.data.account_name)} (${capitalizeFirst(bankDetails.data.bank_name)}) selected as preferred bank`,
        });
      },
      onError(error) {
        alertApiError(error);
      },
    });
  }, [alertApiError, bankDetails, queryClient, selectPreferredBank, toast]);

  const handleDeleteBankAccount = useCallback(() => {
    if (!bankDetails) return;
    deleteBankAccount(bankDetails?.data._id as string, {
      onSuccess() {
        queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.getUserBanks] });
        toast({
          title: `${capitalizeFirst(bankDetails.data.account_name)} (${capitalizeFirst(bankDetails.data.bank_name)}) deleted`,
        });
        router.push(
          bankDetails?.data.isBusinessAccount ? PATHS.businessBankDetails : PATHS.banksDetails
        );
      },
      onError(error) {
        alertApiError(error);
      },
    });
  }, [alertApiError, bankDetails, deleteBankAccount, queryClient, router, toast]);

  const isPreferredBank =
    userBanks?.data.userPreferredBank?.beneficiary_id === bankDetails?.data.beneficiary_id;

  const content = useMemo(() => {
    if (bankDetailsStatus === 'pending' || userBanksStatus === 'pending')
      return <BankDetailsCardLoader isEdit />;

    if (bankDetails)
      return (
        <>
          <BankDetailsCard bankDetails={bankDetails.data} isEdit />

          <div className="mt-3 space-y-2">
            {!isPreferredBank && (
              <Button
                variant="plain"
                className="block w-full"
                onClick={handleSelectPreferredBank}
                isLoading={isSelectingPreferredBank}
              >
                Make Default
              </Button>
            )}
            <Button
              variant="destructive"
              className="block w-full"
              onClick={handleDeleteBankAccount}
              isLoading={isDeletingBankAccount}
            >
              Delete Bank
            </Button>
          </div>
        </>
      );

    return (
      <div className="mx-auto grid h-[12.813rem] max-w-[19.938rem] place-content-center text-center text-sm">
        Oop! An error occured. We couldn&apos;t find a bank account with that ID. Please try again.
      </div>
    );
  }, [
    bankDetails,
    bankDetailsStatus,
    handleDeleteBankAccount,
    handleSelectPreferredBank,
    isDeletingBankAccount,
    isPreferredBank,
    isSelectingPreferredBank,
    userBanksStatus,
  ]);

  return (
    <Container>
      <SectionHeader title="Bank Details" showBackButton />
      <div className="bg-card-background mx-auto w-full max-w-[25rem] space-y-3.5 rounded-2xl py-6 sm:mx-0 sm:mt-8 sm:px-6 xl:space-y-8">
        <p className="text-sm leading-6">Edit your bank account</p>
        {content}
      </div>
    </Container>
  );
}
