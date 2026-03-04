'use client';

import OtpInput from '@/components/OtpInput';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useMutation } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { useUser } from '@/providers/UserProvider';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { useToast } from '@/hooks/use-toast';
import { sendTransactionOtp } from '../hooks/queries';

const RESEND_COUNTDOWN_TIME = 60;
interface VerifyTransactionProps {
  onConfirm: (pin: string, otp: string) => void;
  onClose: () => void;
  isLoading: boolean;
  title: string;
}

function formatTimeRemaining(seconds: number) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export default function VerifyTransaction({
  onConfirm,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  onClose,
  isLoading,
  title,
}: VerifyTransactionProps) {
  const [pin, setPin] = useState<string>('');
  const [otp, setOtp] = useState<string>('');
  const [otpSent, setOtpSent] = useState(false);
  const [resendCountdown, setResendCountdown] = useState<number>(0);
  const [hasEverSentOtp, setHasEverSentOtp] = useState(false);

  useEffect(() => {
    if (resendCountdown <= 0) {
      setOtpSent(false);
      return undefined;
    }

    const interval = setInterval(() => {
      setResendCountdown((prev) => {
        const newValue = Math.max(0, prev - 1);
        return newValue;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [resendCountdown]);

  const { toast } = useToast();
  const { user } = useUser();
  const { alertApiError } = useHandleApiError();
  const { mutate: sendOtp, isPending: isSendingOtp } = useMutation({
    mutationFn: sendTransactionOtp,
    onError: (error) => {
      setOtp('');
      alertApiError(error);
    },
    onSuccess: () => {
      setHasEverSentOtp(true);
      setOtpSent(true);
      setResendCountdown(RESEND_COUNTDOWN_TIME);
      toast({
        title: 'OTP Sent.',
        description: 'Please check your email.',
      });
    },
  });

  const handleSendOtp = () => {
    sendOtp();
  };

  const handleConfirm = () => {
    // Don't reset countdown - OTP might still be valid if PIN is wrong
    if (!pin || otp.length !== 6) return;
    onConfirm(pin, otp);
  };

  const canSendOtp = !isSendingOtp && resendCountdown === 0;
  const canConfirm = pin.length > 0 && otp.length === 6 && !isLoading;

  return (
    <div className="mx-auto">
      {/* <div className="mx-auto grid size-8 place-content-center rounded-full bg-[rgba(0,50,109,0.10)]">
        <Timer />
      </div> */}
      <p className="mb-8 font-semibold">{title}</p>

      {/* <Input onChange={(e) => setPin(e.target.value)} placeholder="PIN" className="mt-9" /> */}
      <div className="mx-auto w-full">
        <p className="mb- max-w-[13.125rem] text-xs leading-6 text-grey-3">Enter pin</p>
        <Input onChange={(e) => setPin(e.target.value)} type="password" />

        <div className="mx-auto mt-8 w-full">
          {otpSent && (
            <div className="relative mb-2 w-fit rounded-md border border-primary-yellow/50 bg-primary-yellow/5 px-1.5 py-1 text-xs">
              <div>
                An OTP has been sent to your email{' '}
                <span className="font-semibold">
                  {user?.user?.email && `*****${user.user.email.slice(8)}`}{' '}
                </span>{' '}
              </div>
              <p>Please enter the OTP below.</p>
            </div>
          )}
          <p className="w-full text-xs leading-6 text-grey-3">Enter OTP</p>

          <div className="flex items-center gap-x-4 sm:justify-between">
            <OtpInput
              value={otp}
              onChange={(value) => setOtp(value)}
              isPending={isLoading}
              isPinInput
            />

            <Button
              type="button"
              disabled={!canSendOtp || otp.length > 0}
              isLoading={isSendingOtp}
              onClick={handleSendOtp}
              className="h-auto rounded-md bg-primary-blue px-2 py-3 text-sm text-white"
            >
              {hasEverSentOtp ? 'Resend' : 'Send OTP'}
            </Button>
          </div>
        </div>

        {resendCountdown > 0 && (
          <div className="mt-2 text-xs text-gray-500">
            Resend in <span className="font-semibold">{formatTimeRemaining(resendCountdown)}</span>
          </div>
        )}
      </div>

      {/* <div className="mt-8 grid grid-cols-2"> */}
      <div className="mt-8">
        <Button
          type="button"
          className="w-full"
          onClick={handleConfirm}
          disabled={!canConfirm}
          isLoading={isLoading}
        >
          Confirm Withdrawal
        </Button>
        {/* <Button
          type="button"
          onClick={onClose}
          variant="white"
          className="w-full hover:bg-white hover:text-primary-blue"
        >
          Cancel
        </Button> */}
      </div>
    </div>
  );
}
