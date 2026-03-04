/* eslint-disable react/jsx-props-no-spreading */

'use client';

import BankList from '@/components/BankList';
import { Button } from '@/components/ui/button';
import { PATHS } from '@/constants/paths';
import { useAddBusinessBankAccountMutation } from '@/features/settings/hooks/useSettings';
import { useToast } from '@/hooks/use-toast';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { useRouter } from 'nextjs-toploader/app';
import { useState } from 'react';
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
import { useForm } from 'react-hook-form';
import { AddBusinessAccountValues, validation } from '@/lib/validation';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@/components/ui/input';

interface Option {
  label: string;
  value: string;
}

const companyTypeOptions: Option[] = [
  { label: 'BN', value: 'bn' },
  { label: 'RC', value: 'rc' },
  { label: 'IT', value: 'it' },
];

export default function AddBusinessAccount() {
  const [validatedAccountDetail, setValidatedAccountDetail] = useState<ValidatedAccount | null>(
    null
  );
  const { mutate: addBusinessBankAccount, isPending: addingBusinessBankAccount } =
    useAddBusinessBankAccountMutation();
  const { alertApiError } = useHandleApiError();
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<AddBusinessAccountValues>({
    resolver: zodResolver(validation.addBusinessBankAccount),

    defaultValues: { companyName: '', companyType: '', rcNumber: '' },
  });

  const onSubmit = form.handleSubmit((values) => {
    if (!validatedAccountDetail) return;
    const { accountName, accountNumber, bankCode, bankName } = validatedAccountDetail;
    const { companyName, companyType, rcNumber } = values;

    addBusinessBankAccount(
      {
        companyName,
        account_number: accountNumber,
        account_name: accountName,
        bank_code: bankCode,
        bank_name: bankName,
        companyType,
        rcNumber,
      },
      {
        onSuccess() {
          toast({ title: 'Bank account added!' });
          router.push(PATHS.businessBankDetails);
        },
        onError(error) {
          alertApiError(error);
        },
      }
    );
  });

  return (
    <div className="mt-4 space-y-10">
      <form id="add-business-account" onSubmit={onSubmit} className="space-y-2.5">
        <Form {...form}>
          <FormField
            control={form.control}
            name="companyName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Company Name</FormLabel>
                <FormControl {...field}>
                  <Input placeholder="Enter company name" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="companyType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Company Type</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger {...field}>
                      <SelectValue placeholder="Select company type" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {companyTypeOptions.map(({ label, value }) => (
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
          <FormField
            control={form.control}
            name="rcNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{form.watch('companyType').toUpperCase() || 'RC'} Number</FormLabel>
                <FormControl {...field}>
                  <Input
                    type="number"
                    placeholder={`Enter ${form.watch('companyType').toUpperCase() || 'RC'} number`}
                    inputMode="numeric"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </Form>
        <BankList
          validatedAccountDetail={validatedAccountDetail}
          setValidatedAccountDetail={setValidatedAccountDetail}
        />
      </form>
      <Button
        disabled={!validatedAccountDetail}
        isLoading={addingBusinessBankAccount}
        type="submit"
        form="add-business-account"
        className="mt-5 w-full"
      >
        Confirm
      </Button>
    </div>
  );
}
