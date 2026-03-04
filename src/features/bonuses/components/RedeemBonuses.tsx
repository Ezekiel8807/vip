'use client';

import BonusesIllustration from '@/public/images/bonuses-illustration.svg';
import Gift from '@/public/images/gift.svg';
import { Button } from '@/components/ui/button';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import StatusModal from '@/components/StatusModal';
import RedeemBonusesModal from './RedeemBonusesModal';
import RedeemSummaryModal from './RedeemSummaryModal';

export default function RedeemBonuses() {
  const [modal, setModal] = useState<'redeem' | 'summary' | 'success' | 'none'>('none');

  return (
    <>
      <StatusModal
        type="success"
        open={modal === 'success'}
        title="Success!"
        onClose={() => {
          setModal('none');
        }}
        description={`0.90483 USDT has been sent to 8iyur8....f34oi3\n Successfully. `}
        actionText="See activity"
        onActionClick={() => {
          setModal('none');
        }}
      />
      <RedeemSummaryModal
        open={modal === 'summary'}
        onClose={() => setModal('none')}
        onConfirm={() => setModal('success')}
      />
      <RedeemBonusesModal
        open={modal === 'redeem'}
        onClose={() => setModal('none')}
        onContinue={() => setModal('summary')}
      />
      <div className="space-y-5 rounded-2xl bg-primary-blue md:w-fit md:p-6">
        <div className="flex items-start justify-between rounded-3xl bg-[rgba(59,89,152,0.25)] p-4 md:w-[21.375rem]">
          <div className="space-y-4">
            <p className="text-xs uppercase text-off-white">Total POINTS Earned</p>
            <div className="text-3xl font-bold text-white">780</div>
            <div className="flex items-center">
              <Gift />
              <span className="text-xs text-tertiary-light-blue">NGN 76,000</span>
            </div>
          </div>
          <BonusesIllustration />
        </div>
        <Button
          onClick={() => {
            setModal('redeem');
          }}
          variant="white"
          className="w-full gap-2"
        >
          <span>Redeem</span>
          <ArrowUpRight size={16} />
        </Button>
      </div>
    </>
  );
}
