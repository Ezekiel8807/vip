import React from 'react';
import { Metadata } from 'next';
import VerifyEmailForm from '@/features/auth/components/VerifyEmailForm';
import FormWrapper from '@/features/auth/components/AuthFormWrapper';

export const metadata: Metadata = {
  title: 'Verify email',
};

export default async function VerifyEmail({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const params = await searchParams;
  return (
    <FormWrapper
      title="Verify your email"
      description={
        <p>
          We sent an OTP code to your email <b>{params.email}</b>
        </p>
      }
    >
      <VerifyEmailForm />
    </FormWrapper>
  );
}
