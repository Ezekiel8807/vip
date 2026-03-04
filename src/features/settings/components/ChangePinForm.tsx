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
import { ChangePinValues, validation } from '@/lib/validation';
import OtpInput from '@/components/OtpInput';
import { Button } from '@/components/ui/button';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { useToast } from '@/hooks/use-toast';
import SectionHeader from '@/components/SectionHeader';
import { useRouter } from 'nextjs-toploader/app';
import { useChangePinMutation } from '@/features/settings/hooks/useSettings';

export default function CreatePinForm() {
  const [showConfirmPin, setShowConfirmPin] = useState<boolean>(false);
  const form = useForm<ChangePinValues>({
    resolver: zodResolver(validation.changePin),
    defaultValues: { oldPin: '', newPin: '' },
    mode: 'onChange',
  });
  const { toast } = useToast();
  const { alertApiError } = useHandleApiError();

  const { mutate: changePin, isPending: isChangingPin } = useChangePinMutation();

  const router = useRouter();

  const onSubmit = form.handleSubmit((data) => {
    changePin(data, {
      onSuccess() {
        toast({
          title: 'PIN changed successfully',
          description: 'You can now use your new PIN for transactions',
        });
        form.reset();
        setShowConfirmPin(false);
      },
      onError: alertApiError,
    });
  });

  return (
    <>
      <SectionHeader
        title={!showConfirmPin ? 'Change PIN' : 'Confirm your PIN'}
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
        <h4 className="hidden text-sm font-bold lg:block">Change PIN</h4>
        <p className="mt-2 hidden text-sm lg:block">
          {showConfirmPin ? 'Enter your new PIN' : 'Enter your current PIN'}
        </p>
        <form onSubmit={onSubmit} className="mt-1.5 grid gap-2.5">
          <Form {...form}>
            {!showConfirmPin ? (
              <FormField
                control={form.control}
                name="oldPin"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Enter PIN</FormLabel>
                    <FormControl {...field}>
                      <OtpInput
                        value={form.watch('oldPin')}
                        onChange={(value) => {
                          form.setValue('oldPin', value);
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
                name="newPin"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Enter PIN</FormLabel>
                    <FormControl {...field}>
                      <OtpInput
                        value={form.watch('newPin')}
                        onChange={(value) => {
                          form.setValue('newPin', value);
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
              isLoading={isChangingPin}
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
              isLoading={isChangingPin}
            >
              Confirm
            </Button>
          )}
        </form>
      </div>
    </>
  );
}
