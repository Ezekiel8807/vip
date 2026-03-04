'use client';

import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'nextjs-toploader/app';

export default function BackButton() {
  const router = useRouter();
  return (
    <Button
      title="Go back"
      size="icon"
      variant="plain"
      className="-ml-2 grid place-content-center"
      onClick={() => router.back()}
    >
      <ArrowLeft />
    </Button>
  );
}
