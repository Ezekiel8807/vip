/* eslint-disable react/jsx-props-no-spreading */

import CopyButton from '@/components/CopyButton';
import Modal from '@/components/Modal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { TwoFaConfirmationValues, validation } from '@/lib/validation';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { useEnableGoogleTwoFaMutation } from '../hooks/useSettings';

interface GoogleAuthConfirmationProps {
  open: boolean;
  onClose: () => void;
  googleAuthActivationDetails: {
    qrCodeUrl: string;
    manualCode: string;
  };
  onActivate: (value: string) => void;
}

export default function GoogleAuthConfirmation({
  open,
  onClose,
  googleAuthActivationDetails,
  onActivate,
}: GoogleAuthConfirmationProps) {
  const form = useForm<TwoFaConfirmationValues>({
    resolver: zodResolver(validation.twoFaConfirmation),
    defaultValues: { token: '' },
  });
  const { mutate: enableGoogleTwoFaMutation, isPending: isGoogleTwoFaPending } =
    useEnableGoogleTwoFaMutation();
  const { alertApiError } = useHandleApiError();

  const handlePaste = async () => {
    const clipboardText = await navigator.clipboard.readText();
    form.setValue('token', clipboardText, { shouldValidate: true });
  };

  const onSubmit = form.handleSubmit((data) => {
    enableGoogleTwoFaMutation(
      { token: data.token },
      {
        onSuccess() {
          onActivate('Google Authenticator');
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
        <form onSubmit={onSubmit} className="space-y-8">
          <h2 className="font-bold">Google Authenticator Verification </h2>
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-2xl border border-primary-blue bg-[rgba(237,245,255,0.50)] px-1 text-xs leading-6 text-primary-blue dark:bg-gray-700 dark:text-primary-sky">
                Step 1
              </span>
              <p className="text-semibold">Scan QR code</p>
            </div>
            <p className="mt-2 text-xs leading-6 text-[#2E2E2E] dark:text-white">
              Use the QR code below or enter the secret key manually into your authenticator app.
            </p>
          </div>
          <div>
            <Image
              height={189}
              width={189}
              alt="QR Code"
              src={googleAuthActivationDetails.qrCodeUrl}
              className="mx-auto"
            />
            <div className="mt-2">
              <span className="mb-0.5 inline-block text-xs">Secret Key</span>
              <div className="relative">
                <Input
                  readOnly
                  value={googleAuthActivationDetails.manualCode}
                  className="truncate pr-20 hover:ring-input focus-visible:ring-1 focus-visible:ring-input"
                />

                <CopyButton
                  value={googleAuthActivationDetails.manualCode}
                  buttonClassName="absolute group rounded-md transition-all duration-300 py-1 px-2 right-2 hover:bg-primary-blue dark:hover:bg-primary-sky top-1/2 flex -translate-y-1/2 items-center gap-2.5 hover:text-white dark:hover:text-white"
                >
                  <span className="text-sm text-primary-blue transition-all duration-300 group-hover:text-white dark:text-primary-sky dark:hover:text-white">
                    Copy
                  </span>
                </CopyButton>
              </div>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-2xl border border-primary-blue bg-[rgba(237,245,255,0.50)] px-1 text-xs leading-6 text-primary-blue dark:bg-gray-700 dark:text-primary-sky">
                Step 2
              </span>
              <p className="text-semibold">Get verification code</p>
            </div>
            <p className="mt-2 text-xs leading-6 text-[#2E2E2E] dark:text-white">
              Enter the 6-digit code generated in your google authenticator app
            </p>
            <div className="mt-2">
              <FormField
                control={form.control}
                name="token"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Enter OTP to activate</FormLabel>
                    <div className="relative">
                      <FormControl {...field}>
                        <Input type="number" inputMode="numeric" />
                      </FormControl>
                      <button
                        type="button"
                        onClick={handlePaste}
                        className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-2.5 rounded-md px-2 py-1 text-sm text-primary-blue transition-all duration-300 hover:bg-primary-blue hover:text-white dark:text-primary-sky dark:hover:bg-primary-sky dark:hover:text-white"
                      >
                        Paste
                      </button>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>
          <Button type="submit" className="w-full" isLoading={isGoogleTwoFaPending}>
            Activate
          </Button>
        </form>
      </Form>
    </Modal>
  );
}
