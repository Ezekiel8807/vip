'use client';

import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'nextjs-toploader/app';

export default function BackButton() {
  const router = useRouter();
  return (
    <button type="button" className="flex items-center gap-2" onClick={() => router.back()}>
      <ArrowLeft />
      <span className="text-[0.984rem] font-bold">Back</span>
    </button>
  );
}
