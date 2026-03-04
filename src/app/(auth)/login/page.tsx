import { Metadata } from 'next';
import { Suspense } from 'react';
import AuthFormWrapper from '@/features/auth/components/AuthFormWrapper';
import SignInForm from '@/features/auth/components/LoginForm';

export const metadata: Metadata = {
  title: 'Login',
};

export default function page() {
  return (
    <AuthFormWrapper
      title="Welcome back"
      description="Enter your registered email account to login and start trading.
"
    >
      <Suspense>
        <SignInForm />
      </Suspense>
    </AuthFormWrapper>
  );
}
