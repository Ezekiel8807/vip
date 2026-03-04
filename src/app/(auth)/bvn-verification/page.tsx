import { Metadata } from 'next';
import AuthFormWrapper from '@/features/auth/components/AuthFormWrapper';
import BvnVerificationForm from '@/features/auth/components/BvnVerificationForm';

export const metadata: Metadata = { title: 'BVN Verification' };

export default function page() {
  return (
    <AuthFormWrapper
      title="Verify your BVN"
      description={
        <p>
          We need your BVN to verify that you own this account. Dial <b>*565*0#</b> on your
          registered phone.
        </p>
      }
    >
      <BvnVerificationForm />
    </AuthFormWrapper>
  );
}
