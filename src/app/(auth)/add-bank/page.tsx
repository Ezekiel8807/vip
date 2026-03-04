import { Metadata } from 'next';
import AuthFormWrapper from '@/features/auth/components/AuthFormWrapper';
import AddBankForm from '@/features/auth/components/AddBankForm';

export const metadata: Metadata = {
  title: 'Add Bank',
};

export default function AddBank() {
  return (
    <AuthFormWrapper
      title="Add your bank"
      description={
        <p className="text-sm">
          Make sure the <b>name of bank details</b> you are submitting match up with your profile
          details.
        </p>
      }
    >
      <AddBankForm />
    </AuthFormWrapper>
  );
}
