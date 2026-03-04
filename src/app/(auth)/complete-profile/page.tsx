import { Metadata } from 'next';
import AuthFormWrapper from '@/features/auth/components/AuthFormWrapper';
import CompleteProfileForm from '@/features/auth/components/CompleteProfileForm';

export const metadata: Metadata = {
  title: 'Compelete Profile',
};

export default function page() {
  return (
    <AuthFormWrapper title="Complete Profile">
      <CompleteProfileForm />
    </AuthFormWrapper>
  );
}
