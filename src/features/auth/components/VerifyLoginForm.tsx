'use client';

/* eslint-disable react/jsx-props-no-spreading */
import {} from // useSendOtpMutation,
// useVerifyOtpMutation,
'@/features/auth/queries';
import { cn } from '@/lib/utils';

import {
  ChangeEvent,
  // useCallback,
  useEffect,
  // useRef,
  useState,
  useTransition,
} from 'react';
import OTPInput from 'react-otp-input';
// import { PATHS } from '@/constants/paths';
// import { setAuthToken } from '@/lib/cookiesUtils';
// import { useSearchParams, useRouter } from 'next/navigation';
import { useHandleApiError } from '@/hooks/useHandleApiError';
// import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { useSearchParams } from 'next/navigation';
import { verifyLogin } from '../actions/auth';

export default function VerifyLoginForm() {
  const [otp, setOtp] = useState<string>('');
  const searchParams = useSearchParams();
  // const { mutate: verifyOtp, isPending: verifyingOtp } = useVerifyOtpMutation();
  // const { mutate: sendOtp, isPending: sendingOtp } = useSendOtpMutation();
  const [timer, setTimer] = useState<number>(59);
  // const searchParams = useSearchParams();
  const { alertApiError } = useHandleApiError();
  // const { toast } = useToast();
  // const emailAddress = searchParams.get('email') as string;
  // const router = useRouter();
  // const isMounted = useRef<boolean>(true);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (timer === 0) return () => {};
    const intervalId = setInterval(() => {
      setTimer((prevTimer) => prevTimer - 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [timer]);

  const handleSubmit = (e: ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = searchParams.get('email');
    if (!email) return;
    startTransition(async () => {
      const { error } = await verifyLogin({ otp, email });
      if (error) {
        alertApiError(error);
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="gap-2 space-y-6">
      <OTPInput
        value={otp}
        onChange={setOtp}
        numInputs={6}
        inputStyle={{ width: '' }}
        renderInput={(props) => (
          <input
            {...props}
            readOnly={isPending}
            className={cn(
              'focus-visible:ring-inset-2 h-11 w-full max-w-[60px] rounded-[5px] border border-none outline-none ring-1 ring-input transition-all duration-300 read-only:opacity-50 hover:ring-primary-blue focus-visible:ring-primary-blue dark:bg-[#2E2E2E]',
              {
                'focus:ring-pblue hover:ring-pblue dark:hover:ring-pblue dark:focus:ring-inputFocus hover:ring-1 focus:ring-1 dark:text-white':
                  !isPending,
                'readonly:text-pblue selection:bg-transparent dark:read-only:text-white': isPending,
              }
            )}
            type="tel"
            inputMode="numeric"
            placeholder="-"
          />
        )}
        containerStyle={{
          gap: 10,
        }}
        shouldAutoFocus
      />

      <Button type="submit" className="w-full" disabled={otp.length < 6} isLoading={isPending}>
        Verify
      </Button>
      {/* <div className="flex justify-between">
        {timer > 0 && (
          <p className="cursor-progress  text-sm font-bold text-primary-sky opacity-70">
            Resend (0:{timer.toString().padStart(2, '0')}){}
          </p>
        )}
        {timer === 0 && (
          <button
            type="button"
            onClick={handleSendOtp}
            className=" text-sm font-bold text-primary-sky disabled:cursor-progress disabled:opacity-70"
          >
            {sendingOtp ? 'Resending OTP...' : 'Resend OTP'}
          </button>
        )}
        <p className="text-sm">
          Wrong Email?{' '}
          <Link
            className=" font-bold text-primary-sky hover:underline"
            href={PATHS.createAccount}
          >
            Edit
          </Link>
        </p>
      </div> */}
    </form>
  );
}
