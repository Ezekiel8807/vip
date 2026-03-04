'use client';

/* eslint-disable react/jsx-props-no-spreading */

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
import { PATHS } from '@/constants/paths';
import { ForgotPasswordValues, validation } from '@/lib/validation';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { useForgotPasswordMutation } from '@/features/auth/queries';
import { useState } from 'react';
import StatusModal from '@/components/StatusModal';

export default function ForgotPasswordForm() {
  const form = useForm<ForgotPasswordValues>({
    resolver: zodResolver(validation.forgotPassword),
    defaultValues: { email: '' },
  });
  const [showStatusModal, setShowStatusModal] = useState<boolean>(false);
  const { alertApiError } = useHandleApiError();
  const { mutate: forgotPassword, isPending: isForgotPasswordPending } =
    useForgotPasswordMutation();

  const onSubmit = form.handleSubmit((data) => {
    forgotPassword(
      { ...data },
      {
        onSuccess() {
          setShowStatusModal(true);
        },
        onError(error) {
          alertApiError(error);
        },
      }
    );
  });
  return (
    <>
      <form onSubmit={onSubmit} className="space-y-5">
        <Form {...form}>
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl {...field}>
                  <Input type="email" placeholder="Enter valid email" autoComplete="new-password" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </Form>
        <Button className="w-full" isLoading={isForgotPasswordPending} type="submit">
          Confirm
        </Button>
        <p className="mx-auto mt-3 max-w-[18.625rem] text-center text-sm">
          I don’t have a Bpayex Account?
          <Link
            href={PATHS.createAccount}
            className="text-[#0053B4] hover:underline dark:text-primary-sky"
          >
            {' '}
            Sign up
          </Link>
        </p>
      </form>

      <StatusModal
        type="success"
        open={showStatusModal}
        title="Password Reset"
        onClose={() => {
          setShowStatusModal(false);
        }}
        description={`We sent a mail to your email with instructions on\n how to reset your password.`}
        actionText="Continue"
        onActionClick={() => {
          setShowStatusModal(false);
        }}
      />
    </>
  );
}
