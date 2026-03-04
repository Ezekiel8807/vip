/* eslint-disable react/jsx-props-no-spreading */

import { useUser } from '@/providers/UserProvider';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { DeleteAccountConfirmationValues, validation } from '@/lib/validation';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useConfirmDeleteAccountMutation } from '@/features/settings/hooks/useSettings';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import Modal from '../../../components/Modal';
import { Button } from '../../../components/ui/button';
import { PasswordInput } from '../../../components/PasswordInput';

interface DeleteAccountConfimationProps {
  open: boolean;
  onClose: () => void;
  reason: string;
  onDelete: () => void;
}

export default function DeleteAccountConfimation({
  open,
  onClose,
  reason,
  onDelete,
}: DeleteAccountConfimationProps) {
  const { user } = useUser();
  const form = useForm<DeleteAccountConfirmationValues>({
    resolver: zodResolver(validation.deleteAccountConfirmation),
    defaultValues: { token: '' },
  });
  const { mutate: confirmDeleteAccount, isPending: isConfirmingDeleteAccount } =
    useConfirmDeleteAccountMutation();
  const { alertApiError } = useHandleApiError();

  const onSubmit = form.handleSubmit((data) => {
    confirmDeleteAccount(
      { reason, token: data.token },
      {
        onSuccess() {
          onDelete();
        },
        onError(error) {
          alertApiError(error);
        },
      }
    );
  });

  return (
    <Modal open={open} onClose={onClose}>
      <Form {...form}>
        <form onSubmit={onSubmit}>
          <h2 className="font-bold">Delete Account</h2>
          <p className="mt-4 text-sm">
            We send an OTP code to your email <br /> <b>{user?.user.email}</b>
          </p>
          <FormField
            control={form.control}
            name="token"
            render={({ field }) => (
              <FormItem className="my-8">
                <FormLabel>OTP</FormLabel>
                <FormControl {...field}>
                  <PasswordInput placeholder="******" type="password" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button isLoading={isConfirmingDeleteAccount} type="submit" className="w-full">
            Continue
          </Button>
        </form>
      </Form>
    </Modal>
  );
}
