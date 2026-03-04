import AuthFormWrapper from '@/features/auth/components/AuthFormWrapper';
import ResetPasswordForm from '@/features/auth/components/ResetPasswordForm';

export default function page() {
  return (
    <AuthFormWrapper
      title="Reset your password"
      description="Input your registered email, so we can help you reset your password."
    >
      <ResetPasswordForm />
    </AuthFormWrapper>
  );
}
