'use client';

import { useState } from 'react';
import SectionHeader from '@/components/SectionHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import DeleteAccountConfimation from '@/features/settings/components/DeleteAccountConfimation';
import StatusModal from '@/components/StatusModal';
import { removeAuthToken } from '@/lib/cookiesUtils';
import { PATHS } from '@/constants/paths';
import { useRouter } from 'nextjs-toploader/app';
import { useDeleteAccountMutation } from '@/features/settings/hooks/useSettings';
import { useHandleApiError } from '@/hooks/useHandleApiError';

enum Modal {
  CONFIRM = 'confirm',
  SUCCESS = 'success',
  NONE = 'none',
}

type Reasons = 'Difficulty navigating the app' | 'Others';

const resonsForDeletion: Reasons[] = ['Difficulty navigating the app', 'Others'];

export default function DeleteAccount() {
  const [selectedReason, setSelectedReason] = useState<Reasons>();
  const [otherReasons, setOtherReasons] = useState<string>('');
  const [activeModal, setActiveModal] = useState<Modal>(Modal.NONE);
  const router = useRouter();
  const { mutate: deleteAccount, isPending: isDeleteAccountPending } = useDeleteAccountMutation();
  const { alertApiError } = useHandleApiError();

  const handleDeleteAccount = () => {
    deleteAccount(undefined, {
      onSuccess() {
        setActiveModal(Modal.CONFIRM);
      },
      onError(error) {
        alertApiError(error);
      },
    });
  };

  return (
    <>
      <DeleteAccountConfimation
        reason={selectedReason && selectedReason !== 'Others' ? selectedReason : otherReasons}
        open={activeModal === Modal.CONFIRM}
        onDelete={() => {
          setActiveModal(Modal.SUCCESS);
        }}
        onClose={() => setActiveModal(Modal.NONE)}
      />
      <StatusModal
        type="success"
        open={activeModal === Modal.SUCCESS}
        title="Success"
        onClose={() => {
          removeAuthToken();
          router.push(PATHS.login);
        }}
        description="Account has been deleted"
      />
      <SectionHeader
        title="Delete Account"
        description="We understand that you might be considering closing your account. Before you proceed, is there anything we can help you with? If you're encountering any issues, our support team is here to assist you in resolving them."
        className="lg:hidden"
      />
      <div className="w-full max-w-[41.438rem] rounded-2xl bg-white dark:bg-[#121212] sm:mt-4 sm:p-6 sm:dark:bg-[#0A0A0A] lg:mt-0">
        <h4 className="hidden text-sm font-bold lg:block">Delete Account</h4>
        <p className="mt-2 hidden max-w-[29.438rem] text-sm lg:block">
          We understand that you might be considering closing your account. Before you proceed, is
          there anything we can help you with? If you`&apos;re encountering any issues, our support
          team is here to assist you in resolving them.
        </p>
        <p className="mt-3.5 text-sm text-grey-3 sm:mt-0 lg:mt-3.5">
          Tell us why you want to delete your account?
        </p>
        <div className="mt-3.5 flex flex-col gap-2.5">
          {resonsForDeletion.map((reason) => (
            <button
              type="button"
              key={reason}
              className="flex items-center justify-between gap-2.5 bg-[#F9F9F9] p-3 text-xs dark:bg-[#0A0A0A] sm:dark:bg-[#121212]"
              onClick={() => setSelectedReason(reason)}
            >
              {reason}
              <div className="size-6 rounded-full border border-grey-3 p-1">
                {selectedReason === reason && (
                  <div className="h-full w-full rounded-full bg-primary-blue" />
                )}
              </div>
            </button>
          ))}
        </div>
        {selectedReason === 'Others' && (
          <Input
            onChange={(e) => setOtherReasons(e.target.value)}
            className="mt-2.5"
            placeholder="Specify Others"
          />
        )}
        <Button
          type="submit"
          className="mt-3 w-full sm:w-[21.25rem]"
          disabled={!selectedReason}
          onClick={handleDeleteAccount}
          isLoading={isDeleteAccountPending}
        >
          Confirm
        </Button>
      </div>
    </>
  );
}
