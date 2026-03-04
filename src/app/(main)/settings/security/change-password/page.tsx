/* eslint-disable react/jsx-props-no-spreading */

'use client';

import { useForm } from 'react-hook-form';
import { ChangePasswordValues, validation } from '@/lib/validation';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import SectionHeader from '@/components/SectionHeader';
import { PasswordInput } from '@/components/PasswordInput';
import { Button } from '@/components/ui/button';
import { useUpdatePasswordMutation } from '@/features/settings/hooks/useSettings';
import { useState } from 'react';
import StatusModal from '@/components/StatusModal';
import { useHandleApiError } from '@/hooks/useHandleApiError';

export default function ChangePassword() {
  const form = useForm<ChangePasswordValues>({
    resolver: zodResolver(validation.changePassword),
    criteriaMode: 'all',
    defaultValues: { newPassword: '', oldPassword: '', confirmPassword: '' },
  });

  const { mutate: updatePassword, isPending: isUpdatingPassword } = useUpdatePasswordMutation();
  const [showSuccess, setShowSuccess] = useState<boolean>(false);
  const { alertApiError } = useHandleApiError();

  const onSubmit = form.handleSubmit((data) => {
    const { oldPassword, newPassword } = data;
    updatePassword(
      { oldPassword, newPassword },
      {
        onSuccess() {
          setShowSuccess(true);
        },
        onError(error) {
          alertApiError(error);
        },
      }
    );
  });

  const handleCloseModal = () => {
    form.reset();
    setShowSuccess(false);
  };

  return (
    <>
      <StatusModal
        type="success"
        open={showSuccess}
        title="Success"
        onClose={handleCloseModal}
        description={`Your password has been updated successfully.\nLogin with your new credentials.`}
      />
      <SectionHeader
        title="Change your password"
        description="Upgrade your account security by changing your password"
        className="lg:hidden"
      />
      <div className="w-full max-w-[41.438rem] rounded-2xl bg-white dark:bg-[#121212] sm:mt-4 sm:p-6 sm:dark:bg-[#0A0A0A] lg:mt-0">
        <h4 className="hidden text-sm font-bold lg:block">Change your password</h4>
        <p className="mt-2 hidden text-sm lg:block">
          Upgrade your account security by changing your password
        </p>
        <form onSubmit={onSubmit} className="mt-1.5 grid gap-2.5">
          <Form {...form}>
            <FormField
              control={form.control}
              name="oldPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Current Password</FormLabel>
                  <FormControl {...field}>
                    <PasswordInput
                      autoComplete="new-password"
                      placeholder="Enter current password"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="newPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>New Password</FormLabel>
                  <FormControl {...field}>
                    <PasswordInput
                      listValidationErrors
                      autoComplete="new-password"
                      placeholder="Enter new password"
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
                  <FormLabel>Confirm New Password</FormLabel>
                  <FormControl {...field}>
                    <PasswordInput autoComplete="new-password" placeholder="Enter new password" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </Form>

          <Button
            className="mt-3 w-full sm:w-[21.25rem]"
            type="submit"
            isLoading={isUpdatingPassword}
          >
            Confirm
          </Button>
        </form>
      </div>
    </>
  );
}
