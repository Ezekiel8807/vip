'use client';

import { useRouter } from 'nextjs-toploader/app';
import { PATHS } from '@/constants/paths';
import { Button } from '@/components/ui/button';

interface NotFoundProps {
  text?: string;
}

export default function NotFound({ text = 'This page could not be found!' }: NotFoundProps) {
  const router = useRouter();
  return (
    <section>
      <div className="mx-auto mt-[20%] flex flex-col items-center gap-2">
        <div className="flex items-center gap-6">
          <h2 className="text-5xl">404</h2>{' '}
          <div className="h-14 w-[1px] bg-black dark:bg-gray-700" />
          <p className="text-grey-text">{text}</p>
        </div>

        <Button onClick={() => router.replace(PATHS.dashboard)} className="mt-5 h-10 px-4">
          Return to the Bpayex Homepage
        </Button>
      </div>
    </section>
  );
}
