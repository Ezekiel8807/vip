'use client';

import { Button } from '@/components/ui/button';
/* eslint-disable react/jsx-props-no-spreading */

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { PATHS } from '@/constants/paths';
import { ResetPasswordValues, validation } from '@/lib/validation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { PasswordInput } from '@/components/PasswordInput';
import { useRouter } from 'nextjs-toploader/app';
import { useResetPasswordMutation } from '@/features/auth/queries';
import { useParams } from 'next/navigation';
import StatusModal from '@/components/StatusModal';
import { useState } from 'react';

export default function ResetPasswordForm() {
  const form = useForm<ResetPasswordValues>({
    resolver: zodResolver(validation.resetPassword),
    defaultValues: { password: '', confirmPassword: '' },
    criteriaMode: 'all',
  });
  const router = useRouter();
  const [showStatusModal, setShowStatusModal] = useState<boolean>(false);
  const { alertApiError } = useHandleApiError();
  const { mutate: resetPassord, isPending: isResetPasswordPending } = useResetPasswordMutation();
  const { id, token } = useParams<{ id: string; token: string }>();

  const onSubmit = form.handleSubmit((data) => {
    resetPassord(
      { id, token, payload: { password: data.password } },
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
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl {...field}>
                  <PasswordInput
                    listValidationErrors
                    placeholder="*******"
                    autoComplete="new-password"
                  />
                </FormControl>
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Confirm Password</FormLabel>
                <FormControl {...field}>
                  <PasswordInput placeholder="*******" autoComplete="new-password" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </Form>

        <Button className="w-full" isLoading={isResetPasswordPending} type="submit">
          Confirm
        </Button>
      </form>
      <StatusModal
        type="success"
        open={showStatusModal}
        title="Success!"
        onClose={() => {
          setShowStatusModal(false);
        }}
        description={`Your password has been successfully reset. Login with\nyour new credentials to continue.`}
        actionText="Go to login"
        onActionClick={() => {
          router.push(PATHS.login);
        }}
      />
    </>
  );
}
