import AuthFormWrapper from '@/features/auth/components/AuthFormWrapper';
import ForgotPasswordForm from '@/features/auth/components/ForgotPasswordForm';

export default function ForgotPassword() {
  return (
    <AuthFormWrapper
      title="Reset your password"
      description="Input your registered email, so we can help you reset your password."
    >
      <ForgotPasswordForm />
    </AuthFormWrapper>
  );
}
