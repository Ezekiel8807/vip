/* eslint-disable react/jsx-props-no-spreading */

'use client';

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
import { validation, type BvnVerificationValues } from '@/lib/validation';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { useRouter } from 'nextjs-toploader/app';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { useBvnVerificationMutation } from '@/features/settings/hooks/useSettings';
import { CircleAlert } from 'lucide-react';
import { useState } from 'react';
import StatusModal from '@/components/StatusModal';

export default function BvnVerificationForm() {
  const router = useRouter();
  const form = useForm<BvnVerificationValues>({
    resolver: zodResolver(validation.bvnVerification),
    defaultValues: { idNumber: '' },
  });
  const [showStatusModal, setShowStatusModal] = useState<boolean>(false);
  const { alertApiError } = useHandleApiError();
  const { mutate: bvnVerificationMutation, isPending } = useBvnVerificationMutation();

  const onSubmit = form.handleSubmit(async (values) => {
    bvnVerificationMutation(values, {
      onSuccess() {
        setShowStatusModal(true);
      },
      onError(error) {
        alertApiError(error);
      },
    });
  });

  return (
    <>
      <form onSubmit={onSubmit}>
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
          <CircleAlert className="rounded-full bg-[#E2E2E2] text-white" size={12} />
          <div className="text-[0.625rem]">
            <p>Your Information is only going to be used for identity verification. </p>
            <Link href={PATHS.BVN_VERIFICATION} className="text-primary-blue underline">
              See why we need it
            </Link>
          </div>
        </div>
        <Button className="mt-5 w-full" type="submit" isLoading={isPending}>
          Verify
        </Button>
      </form>

      <StatusModal
        type="info"
        open={showStatusModal}
        title="Verification Processing"
        onClose={() => {
          setShowStatusModal(false);
          router.push(PATHS.dashboard);
        }}
        description={`Your KYC request is being processed.\nYou will receive an email when your request has been completed.`}
        actionText="Proceed to dashboard"
        onActionClick={() => {
          setShowStatusModal(false);
          router.push(PATHS.dashboard);
        }}
      />
    </>
  );
}
