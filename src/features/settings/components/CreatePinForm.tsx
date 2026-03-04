/* eslint-disable react/jsx-props-no-spreading */

'use client';

import React, { useState } from 'react';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { validation, CreatePinValues } from '@/lib/validation';
import OtpInput from '@/components/OtpInput';
import { Button } from '@/components/ui/button';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { useToast } from '@/hooks/use-toast';
import SectionHeader from '@/components/SectionHeader';
import { useRouter } from 'nextjs-toploader/app';
import { useCreatePinMutation } from '@/features/settings/hooks/useSettings';
import { useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/constants/queryKeys';

export default function CreatePinForm() {
  const [showConfirmPin, setShowConfirmPin] = useState<boolean>(false);
  const form = useForm<CreatePinValues>({
    resolver: zodResolver(validation.createPin),
    defaultValues: { pin: '', confirmPin: '' },
    mode: 'onChange',
  });
  const { toast } = useToast();
  const { alertApiError } = useHandleApiError();
  const { mutate: createPin, isPending: isCreatingPin } = useCreatePinMutation();

  const queryClient = useQueryClient();
  const router = useRouter();

  const pin = form.watch('pin');

  const onSubmit = form.handleSubmit((data) => {
    createPin(
      { pin: data.pin },
      {
        onSuccess() {
          toast({
            title: 'PIN created successfully',
            description: 'You can now use your PIN for transactions',
          });
          queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.getUser] });
          form.reset();
          setShowConfirmPin(false);
        },
        onError: alertApiError,
      }
    );
  });

  return (
    <>
      <SectionHeader
        title={!showConfirmPin ? 'Create New PIN' : 'Confirm your PIN'}
        description="Upgrade your account security with your 6-Digit PIN"
        className="lg:hidden"
        onBackButtonClick={() => {
          if (showConfirmPin) {
            form.reset();
          } else {
            router.back();
          }
        }}
      />
      <div className="w-fit max-w-[41.438rem] rounded-2xl bg-white dark:bg-[#121212] sm:mt-4 sm:p-6 sm:dark:bg-[#0A0A0A] lg:mt-0">
        <h4 className="hidden text-sm font-bold lg:block">
          {showConfirmPin ? 'Confirm your PIN' : 'Create New PIN'}
        </h4>
        <p className="mt-2 hidden text-sm lg:block">
          Upgrade your account security with your 6-Digit PIN
        </p>
        <form onSubmit={onSubmit} className="mt-1.5 grid gap-2.5">
          <Form {...form}>
            {!showConfirmPin ? (
              <FormField
                control={form.control}
                name="pin"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Enter PIN</FormLabel>
                    <FormControl {...field}>
                      <OtpInput
                        value={pin}
                        onChange={(value) => {
                          form.setValue('pin', value);
                          if (value.length === 6) setShowConfirmPin(true);
                        }}
                        isPending={false}
                      />
                    </FormControl>
                    <FormMessage className="relative mt-2 block pt-2 text-center" />
                  </FormItem>
                )}
              />
            ) : (
              <FormField
                key={String(showConfirmPin)}
                control={form.control}
                name="confirmPin"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Enter PIN</FormLabel>
                    <FormControl {...field}>
                      <OtpInput
                        value={form.watch('confirmPin')}
                        onChange={(value) => {
                          form.setValue('confirmPin', value);
                          // if (value === '') setShowConfirmPin(false);
                        }}
                        isPending={false}
                      />
                    </FormControl>
                    <FormMessage className="relative mt-2 block pt-2 text-center" />
                  </FormItem>
                )}
              />
            )}
          </Form>

          {showConfirmPin && !form.formState.isValid && (
            <Button
              className="mx-auto mt-3 w-full sm:w-[21.25rem]"
              type="submit"
              isLoading={isCreatingPin}
              onClick={() => {
                form.reset();
                setShowConfirmPin(false);
              }}
            >
              {!showConfirmPin ? 'Proceed' : 'Back'}
            </Button>
          )}
          {form.formState.isValid && (
            <Button
              className="mx-auto mt-3 w-full sm:w-[21.25rem]"
              type="submit"
              isLoading={isCreatingPin}
            >
              Confirm
            </Button>
          )}
        </form>
      </div>
    </>
  );
}
