'use client';

import SectionHeader from '@/components/SectionHeader';
import EmailTwoFaConfirmation from '@/features/settings/components/EmailTwoFaConfirmation';
import StatusModal from '@/components/StatusModal';
import { Button } from '@/components/ui/button';
import { PATHS } from '@/constants/paths';
import { useUpdateTwoFaMutation } from '@/features/settings/hooks/useSettings';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { cn } from '@/lib/utils';
import { useUser } from '@/providers/UserProvider';
import Mail from '@/public/images/mail.svg';
import Scanner from '@/public/images/scanner.svg';
import { useRouter } from 'nextjs-toploader/app';
import { FC, SVGProps, useEffect, useState } from 'react';
import GoogleAuthConfirmation from '@/features/settings/components/GoogleAuthConfirmation';
import { QUERY_KEYS } from '@/constants/queryKeys';
import { useQueryClient } from '@tanstack/react-query';

enum ConfirmationModal {
  EMAIL = 'email',
  GOOGLE = 'google',
  NONE = 'none',
}

interface TwoFaOption {
  label: string;
  description: string;
  icon: FC<SVGProps<SVGElement>>;
  value: TwoFaType;
}

const twoFaOptions: TwoFaOption[] = [
  {
    label: 'Email',
    description: 'Send OTP to my mail',
    icon: Mail,
    value: 'email',
  },
  {
    label: 'Google Auth App',
    description: 'Recommended',
    icon: Scanner,
    value: 'google_auth',
  },
];

export default function TwoFa() {
  const [selectedTwoFaType, setSelectedTwoFaType] = useState<TwoFaType | null>(null);
  const [updatedTwoFaType, setUpdatedTwoFaType] = useState<string | null>(null);
  const [confirmationModal, setConfirmationModal] = useState<ConfirmationModal>(
    ConfirmationModal.NONE
  );
  const [googleAuthActivationDetails, setGoogleAuthActivationDetails] = useState<{
    qrCodeUrl: string;
    manualCode: string;
  }>({ manualCode: '', qrCodeUrl: '' });

  const { mutate: mutateUpdateTwoFa, isPending: isTwoFAUpdatePending } = useUpdateTwoFaMutation();
  const { alertApiError } = useHandleApiError();
  const { user } = useUser();
  const router = useRouter();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (user?.user?.user2fa && !selectedTwoFaType) {
      setSelectedTwoFaType(user.user.user2fa);
    }
  }, [selectedTwoFaType, user?.user?.user2fa]);

  const handleUpdateTwoFa = (type: TwoFaType | null) => {
    if (!type) return;
    mutateUpdateTwoFa(type, {
      onSuccess(res) {
        if (type === 'google_auth' && res.data && res.data.manualCode && res.data.qrCodeUrl) {
          const { manualCode, qrCodeUrl } = res.data;
          setConfirmationModal(ConfirmationModal.GOOGLE);
          setGoogleAuthActivationDetails({
            manualCode,
            qrCodeUrl,
          });
        } else {
          setConfirmationModal(ConfirmationModal.EMAIL);
        }
      },
      onError(error) {
        setSelectedTwoFaType(user?.user?.user2fa || null);
        alertApiError(error);
      },
    });
  };

  const handleConfirmTwoFaActivation = (type: string) => {
    queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.getUser] });
    setConfirmationModal(ConfirmationModal.NONE);
    setUpdatedTwoFaType(type);
  };

  const handleCloseConfirmationModal = () => setConfirmationModal(ConfirmationModal.NONE);

  return (
    <>
      <StatusModal
        type="success"
        open={Boolean(updatedTwoFaType)}
        title="Success"
        onClose={() => {
          setUpdatedTwoFaType(null);
        }}
        description={`Your account is now secure with 2FA. You will be\nrequired to use ${updatedTwoFaType} for login and transactions`}
        actionText="Continue to dashboard"
        onActionClick={() => router.push(PATHS.dashboard)}
      />

      <EmailTwoFaConfirmation
        open={confirmationModal === ConfirmationModal.EMAIL}
        onClose={handleCloseConfirmationModal}
        onActivate={handleConfirmTwoFaActivation}
      />
      <GoogleAuthConfirmation
        open={confirmationModal === ConfirmationModal.GOOGLE}
        onClose={handleCloseConfirmationModal}
        onActivate={handleConfirmTwoFaActivation}
        googleAuthActivationDetails={googleAuthActivationDetails}
      />

      <SectionHeader
        title="2 Factor Authentication"
        description="Use at least one method of 2FA to sector your account. You will use it for transaction and login."
        className="lg:hidden"
      />
      <div className="w-full max-w-[41.438rem] rounded-2xl bg-white dark:bg-[#121212] sm:mt-4 sm:p-6 sm:dark:bg-[#0A0A0A] lg:mt-0">
        <h4 className="hidden text-sm font-bold lg:block">2 Factor Authentication</h4>
        <p className="mt-2 hidden max-w-[30.375rem] text-sm lg:block">
          Use at least one method of 2FA to sector your account. You will use it for transaction and
          login.
        </p>
        <div className="mt-4 flex flex-col gap-4">
          {twoFaOptions.map((option) => {
            return (
              <button
                key={option.label}
                type="button"
                className="flex items-center gap-2.5 bg-[#F9F9F9] p-3 dark:bg-[#0A0A0A] sm:dark:bg-[#121212]"
                onClick={() => {
                  if (user?.user?.user2fa !== 'google_auth') setSelectedTwoFaType(option.value);
                }}
              >
                <div className="rounded-[6px] bg-[rgba(129,129,129,0.10)] p-2">
                  <option.icon />
                </div>
                <div className="flex-1">
                  <p className="text-left font-medium">{option.label}</p>
                  <p
                    className={cn(
                      'text-left text-xs',
                      option.value === 'google_auth' && 'text-tertiary-green'
                    )}
                  >
                    {option.description}
                  </p>
                </div>

                <div
                  className={cn('size-6 rounded-full border border-grey-3 p-1', {
                    hidden: !user,
                  })}
                >
                  {selectedTwoFaType === option.value && (
                    <div className="h-full w-full rounded-full bg-primary-blue" />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {user && user?.user?.user2fa !== 'google_auth' && (
          <Button
            className="mt-3 w-full sm:w-[21.25rem]"
            onClick={() => handleUpdateTwoFa(selectedTwoFaType)}
            disabled={!selectedTwoFaType || selectedTwoFaType === user?.user?.user2fa}
            isLoading={isTwoFAUpdatePending}
          >
            Confirm
          </Button>
        )}
      </div>
    </>
  );
}
