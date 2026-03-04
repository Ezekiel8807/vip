/* eslint-disable react/jsx-props-no-spreading */

'use client';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { NairaTopUpValues, validation } from '@/lib/validation';
import { zodResolver } from '@hookform/resolvers/zod';
import { ControllerRenderProps, useForm } from 'react-hook-form';
import { useGetAssetDataQuery, useNairaDepositMutation } from '../hooks/queries';

const DEPOSIT_FEE = 100;

interface NairaTopUpAmountProps {
  onClose: () => void;
  onContinue: (response: NairaTopUpData) => void;
}

export default function NairaTopUpAmount({ onClose, onContinue }: NairaTopUpAmountProps) {
  const { data: depositAssetData, isLoading: isDepositAssetDataLoading } = useGetAssetDataQuery(
    'ngn',
    'deposit-asset'
  );

  const form = useForm<NairaTopUpValues>({
    resolver: zodResolver(
      validation.nairaTopUp({
        minLimit: depositAssetData?.data.minimum,
        maxLimit: depositAssetData?.data.maximum,
      })
    ),
    defaultValues: { amount: '' },
    mode: 'onChange',
  });

  const { mutate: nairaDepositMutation, isPending: isNairaDepositMutationPending } =
    useNairaDepositMutation();
  const { alertApiError } = useHandleApiError();

  const handleSubmit = form.handleSubmit((data) => {
    nairaDepositMutation(
      { amount: Number(data.amount) },
      {
        onSuccess(res) {
          onContinue(res.data);
        },
        onError(error) {
          alertApiError(error);
        },
      }
    );
  });

  const handleAmountChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: ControllerRenderProps<NairaTopUpValues, 'amount'>
  ) => {
    let { value } = e.target;

    if (value === '') {
      field.onChange('');
      return;
    }

    value = value.replace(/[^0-9.]/g, '');

    const parts = value.split('.');
    if (parts.length > 2) {
      return;
    }

    if (parts.length === 2 && parts[1].length > 2) {
      return;
    }

    field.onChange(value);
  };

  const amount = form.watch('amount');
  const amountError = form.formState.errors.amount?.message;

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* <div>
        <div className="mx-auto w-fit rounded-lg bg-tertiary-green/10 p-2.5">
          <Naira />
        </div>
        <p className="text-center text-sm leading-6">NGN</p>
      </div> */}

      <Form {...form}>
        <FormField
          control={form.control}
          name="amount"
          render={({ field }) => (
            <FormItem>
              <div className="rounded-xl border-[1.5px] border-[#C2C4CF33] px-4 pb-4 pt-2">
                <FormLabel>Deposit Amount</FormLabel>
                <div className="relative pt-1.5">
                  <FormControl>
                    <Input
                      type="text"
                      inputMode="decimal"
                      placeholder="Enter amount"
                      className="pr-14"
                      value={field.value}
                      onBlur={field.onBlur}
                      name={field.name}
                      ref={field.ref}
                      onChange={(e) => handleAmountChange(e, field)}
                    />
                  </FormControl>
                  <div className="absolute inset-y-0 right-0 top-[10%] flex items-center pr-3 text-sm text-primary-blue dark:text-white">
                    NGN
                  </div>
                </div>
                <div className="text-xs">
                  <p className="py-2 text-red-500">Fee: ₦{DEPOSIT_FEE}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-gray-900 dark:text-white">
                      Total deposit: ₦
                      {amount && Number(amount) >= DEPOSIT_FEE
                        ? (Number(form.getValues('amount')) - DEPOSIT_FEE).toLocaleString()
                        : 0}{' '}
                    </p>
                    {amountError ? (
                      <FormMessage isAmountInputField />
                    ) : (
                      <div className="text-primary-blue">
                        {isDepositAssetDataLoading ? (
                          <p>Loading limit...</p>
                        ) : (
                          <p>
                            Limit {`₦${depositAssetData?.data.minimum.toLocaleString()}`} -{' '}
                            {`₦${depositAssetData?.data.maximum.toLocaleString()}`}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </FormItem>
          )}
        />
      </Form>
      <div className="flex justify-end gap-2 pb-2">
        <Button
          type="button"
          variant="off-white"
          onClick={onClose}
          className="w-full dark:bg-[#171717] dark:text-white/90 dark:hover:bg-[#171717]/80 sm:w-[10rem]"
        >
          Cancel
        </Button>

        <Button
          type="submit"
          isLoading={isNairaDepositMutationPending}
          disabled={!form.formState.isValid || !amount}
          className="w-full sm:w-[10rem]"
        >
          Continue
        </Button>
      </div>
    </form>
  );
}
