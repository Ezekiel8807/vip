'use client';

import BonusesIllustration from '@/public/images/bonuses-illustration.svg';
import Gift from '@/public/images/gift.svg';
import { Button } from '@/components/ui/button';
import { useRouter } from 'nextjs-toploader/app';
import { PATHS } from '@/constants/paths';

export default function BonusesStats() {
  const router = useRouter();
  return (
    <div className="grid w-fit gap-5 rounded-2xl bg-primary-blue md:grid-cols-2 md:p-6">
      <div>
        <h2 className="text-xl font-bold text-white">
          Earn bonuses at every referral, trades, and other tasks
        </h2>
        <p className="mt-2 text-xs text-white">
          Invite a friend and both of you will get 5000 points scored. If you friends trades with
          us, you will get 1000 extra points, just to say Thank you.
        </p>
      </div>
      <div className="relative flex items-start justify-between rounded-3xl bg-[rgba(59,89,152,0.25)] p-4">
        <div className="space-y-4">
          <p className="text-xs uppercase text-off-white">Total POINTS Earned</p>
          <div className="text-3xl font-bold text-white">0</div>
          <div className="flex items-center">
            <Gift />
            <span className="text-xs text-tertiary-light-blue">NGN 0</span>
          </div>
        </div>
        <BonusesIllustration />

        <Button
          onClick={() => router.push(PATHS.bonuses.view)}
          className="absolute inset-x-4 bottom-4"
          variant="white"
        >
          View Bonuses
        </Button>
      </div>
    </div>
  );
}
