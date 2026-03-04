/* eslint-disable react/jsx-props-no-spreading */

import { useUser } from '@/providers/UserProvider';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useVerifyEmailTwoFaMutation } from '@/features/settings/hooks/useSettings';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { TwoFaConfirmationValues, validation } from '@/lib/validation';
import Modal from '@/components/Modal';
import { Button } from '@/components/ui/button';
import { PasswordInput } from '@/components/PasswordInput';

interface EmailTwoFaConfirmationProps {
  open: boolean;
  onClose: () => void;
  onActivate: (value: string) => void;
}

export default function EmailTwoFaConfirmation({
  open,
  onClose,
  onActivate,
}: EmailTwoFaConfirmationProps) {
  const { user } = useUser();
  const form = useForm<TwoFaConfirmationValues>({
    resolver: zodResolver(validation.twoFaConfirmation),
  });
  const { mutate: verifyEmailTwoFaMutation, isPending: isEmailTwoFaPending } =
    useVerifyEmailTwoFaMutation();
  const { alertApiError } = useHandleApiError();

  const onSubmit = form.handleSubmit((data) => {
    verifyEmailTwoFaMutation(
      { token: data.token },
      {
        onSuccess() {
          onActivate('OTP');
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
          <h2 className="font-bold">Activate 2 Factor Authentication</h2>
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
          <Button isLoading={isEmailTwoFaPending} type="submit" className="w-full">
            Continue
          </Button>
        </form>
      </Form>
    </Modal>
  );
}
