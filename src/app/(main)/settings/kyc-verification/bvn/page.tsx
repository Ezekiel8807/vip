/* eslint-disable react/jsx-props-no-spreading */

'use client';

import StatusModal from '@/components/StatusModal';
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
import SkeletonPlaceholder from '@/features/settings/components/SkeletonPlaceholder';
import { useBvnVerificationMutation } from '@/features/settings/hooks/useSettings';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { validation, type BvnVerificationValues } from '@/lib/validation';
import { useUser } from '@/providers/UserProvider';
import { zodResolver } from '@hookform/resolvers/zod';
import { CircleAlert } from 'lucide-react';
import { redirect } from 'next/navigation';
import { useRouter } from 'nextjs-toploader/app';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

export default function LevelTwo() {
  const router = useRouter();
  const [showStatusModal, setShowStatusModal] = useState<boolean>(false);
  const [successMessage, setSuccessMessage] = useState('');

  const form = useForm<BvnVerificationValues>({
    resolver: zodResolver(validation.bvnVerification),
    defaultValues: { idNumber: '' },
  });

  const { alertApiError } = useHandleApiError();
  const { mutate: bvnVerificationMutation, isPending } = useBvnVerificationMutation();

  const { user } = useUser();
  if (!user) return <SkeletonPlaceholder />;

  if (user?.user.level2VerificationStatus === 'verified') {
    redirect(PATHS.kycVerification.index);
  }

  const onSubmit = form.handleSubmit(async (values) => {
    bvnVerificationMutation(values, {
      onSuccess(data) {
        setSuccessMessage(data.message);
        setShowStatusModal(true);
      },
      onError(error) {
        alertApiError(error);
      },
    });
  });

  return (
    <div>
      <h5 className="text-sm font-bold">Select ID Type</h5>
      <p className="text-sm">
        We need your BVN to verify that you own this account. Dial <b>*565*0#</b> on your registered
        phone.
      </p>
      <form onSubmit={onSubmit} className="mt-8">
        <Form {...form}>
          <FormField
            control={form.control}
            name="idNumber"
            render={({ field: { value, onChange, ...rest } }) => (
              <FormItem>
                <FormLabel>ID Number</FormLabel>
                <FormControl {...rest}>
                  <Input
                    type="number"
                    inputMode="numeric"
                    value={value}
                    placeholder="Enter bank verification number (BVN)"
                    onChange={(e) => onChange(e.target.value.slice(0, 11))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </Form>
        <div className="mt-0.5 flex items-start gap-2">
          <CircleAlert className="rounded-full bg-[#E2E2E2] text-white dark:text-black" size={12} />
          <div className="text-[0.625rem]">
            <p>Your Information is only going to be used for identity verification. </p>
            {/* <Link
              href={PATHS.BVN_VERIFICATION}
              className="text-primary-blue underline dark:text-primary-sky"
            >
              See why we need it
            </Link> */}
          </div>
        </div>
        <Button
          className="mx-auto mt-5 block w-full max-w-[340px] sm:mx-0"
          type="submit"
          isLoading={isPending}
        >
          Verify
        </Button>
      </form>

      <StatusModal
        type="success"
        open={showStatusModal}
        title="Success"
        onClose={() => {
          setShowStatusModal(false);
          router.replace(`${PATHS.dashboard}?refresh=true`);
        }}
        description={successMessage}
        // description={`Your KYC request is being processed.\nYou will receive an email when your request has been completed.`}
        actionText="Proceed to dashboard"
        onActionClick={() => {
          setSuccessMessage('');
          setShowStatusModal(false);
          router.replace(`${PATHS.dashboard}?refresh=true`);
        }}
      />
    </div>
  );
}
