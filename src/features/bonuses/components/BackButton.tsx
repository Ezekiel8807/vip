import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'nextjs-toploader/app';
import React from 'react';

export default function BackButton({ label }: { label: string }) {
  const router = useRouter();
  return (
    <button
      type="button"
      className="flex items-center gap-2 text-white"
      onClick={() => router.back()}
    >
      <ArrowLeft size={24} />
      <span className="text-[0.984rem] font-bold">{label}</span>
    </button>
  );
}
