/* eslint-disable react/jsx-props-no-spreading */

import TradeModalWrapper from '@/features/dashboard/components/TradeModalWrapper';
import { useGetUserBanksQuery } from '@/features/settings/hooks/useSettings';
import { RedeemBonusesValues, validation } from '@/lib/validation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { useMemo } from 'react';
import { Button } from '@/components/ui/button';

interface RedeemBonusesModalProps {
  open: boolean;
  onClose: () => void;
  onContinue: () => void;
}

export default function RedeemBonusesModal({ open, onClose, onContinue }: RedeemBonusesModalProps) {
  const form = useForm<RedeemBonusesValues>({
    resolver: zodResolver(validation.redeemBonuses),
    defaultValues: { amount: '', cashDestination: '' },
  });
  const { data: userBanks, isLoading: isLoadingUserBanks } = useGetUserBanksQuery();

  const userBankOptions = useMemo(() => {
    return (
      userBanks?.data.userBanks.map((account) => ({
        label: `${account.account_number} (${account.bank_name})`,
        value: account._id,
      })) ?? []
    );
  }, [userBanks]);

  return (
    <TradeModalWrapper className="max-w-[450px]" title="Redeem Bonus" open={open} onClose={onClose}>
      <form action="" className="5 flex flex-col gap-2">
        <Form {...form}>
          <FormField
            control={form.control}
            name="amount"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Amount</FormLabel>
                <div className="relative">
                  <FormControl {...field}>
                    <Input type="number" inputMode="numeric" placeholder="0" />
                  </FormControl>
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-sm text-primary-blue"
                  >
                    MAX
                  </button>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="relative">
            <Input disabled readOnly type="number" inputMode="numeric" placeholder="0" />

            <button
              type="button"
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-sm text-tertiary-placeholder"
            >
              NGN
            </button>
          </div>
          <FormField
            control={form.control}
            name="cashDestination"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Cash Destination</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger disabled={isLoadingUserBanks} {...field}>
                      <SelectValue placeholder="Select cash destination" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {userBankOptions.map(({ label, value }) => (
                      <SelectItem key={value} value={value}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          {form.watch().cashDestination && (
            <Input
              disabled
              readOnly
              defaultValue={
                userBanks?.data.userBanks.find(
                  (option) => option._id === form.watch().cashDestination
                )?.account_name
              }
            />
          )}
          <div className="mt-8 flex justify-end gap-2">
            <Button
              onClick={onClose}
              type="button"
              variant="plain"
              className="hidden w-full text-primary-blue sm:block"
            >
              Cancel
            </Button>

            <Button onClick={onContinue} type="button" className="w-full">
              Continue
            </Button>
          </div>
        </Form>
      </form>
    </TradeModalWrapper>
  );
}
