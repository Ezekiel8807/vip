'use client';

import ChangePinForm from '@/features/settings/components/ChangePinForm';
import CreatePinForm from '@/features/settings/components/CreatePinForm';
import { useUser } from '@/providers/UserProvider';

export default function ChangePinPage() {
  const { user } = useUser();

  return user?.user?.pin ? <ChangePinForm /> : <CreatePinForm />;
}
