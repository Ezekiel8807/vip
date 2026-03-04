import { Metadata } from 'next';
import AuthFormWrapper from '@/features/auth/components/AuthFormWrapper';
import CreateAccountForm from '@/features/auth/components/CreateAccountForm';

export const metadata: Metadata = {
  title: 'Create account',
};

export default async function CreateAccount({
  params,
}: {
  params: Promise<{ referralCode: string }>;
}) {
  const { referralCode } = await params;
  return (
    <AuthFormWrapper
      title="Create a Bpayex account"
      description={
        <p className="max-w-[349px] text-sm">
          Welcome, create an account by inputing <b>a valid email address</b> to get a verification
          code
        </p>
      }
    >
      <CreateAccountForm referralCode={referralCode} />
    </AuthFormWrapper>
  );
}
