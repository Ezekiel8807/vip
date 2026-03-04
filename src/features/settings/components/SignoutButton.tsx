'use client';

import { logout } from '@/actions/logout';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useTransition } from 'react';

export default function SignOutButton() {
  const [isPending, startTransition] = useTransition();

  const handleLogout = () =>
    startTransition(async () => {
      await logout();
    });

  return (
    <form action={handleLogout}>
      <Button
        type="submit"
        disabled={isPending}
        className={cn(
          'mx-auto block w-full max-w-96 bg-off-white text-tertiary-red hover:bg-tertiary-red hover:text-white xl:hidden',
          isPending && 'bg-tertiary-red'
        )}
      >
        {isPending ? 'Signing out' : 'Sign out'}
      </Button>
    </form>
  );
}
