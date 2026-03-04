import React from 'react';
import Modal from '@/components/Modal';
import { Button } from '@/components/ui/button';
import { getCoinDetails } from '@/lib/helpers/getCoinDetails';

interface RedeemSummaryModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function RedeemSummaryModal({ open, onClose, onConfirm }: RedeemSummaryModalProps) {
  const { CoinLogo } = getCoinDetails('usdt');

  return (
    <Modal open={open} onClose={onClose}>
      <h4 className="font-bold">Review</h4>

      <div className="mt-8 flex flex-col items-center justify-center gap-5 text-center">
        <div className="flex flex-col items-center justify-center gap-1">
          <CoinLogo />
          <p className="text-sm text-tertiary-placeholder">Redeem Points</p>
          <div className="text-sm font-bold">780 Points</div>
        </div>
        <div>
          <p className="text-sm text-tertiary-placeholder">Amount in NGN</p>
          <p className="text-sm font-semibold">₦ 60,000</p>
        </div>
        <div>
          <p className="text-sm text-tertiary-placeholder">Bank destination</p>
          <p className="text-sm font-semibold">
            07663839829 ACCESS BANK
            <br /> ADEWALE ADEDAMOLA{' '}
          </p>
        </div>
        <hr className="w-full" />
        <div>
          <p className="text-sm text-tertiary-placeholder">Amount to receive</p>
          <p className="text-xl font-bold">NGN 58,908.80</p>
        </div>
        <Button
          onClick={() => {
            onConfirm();
          }}
          className="mt-3 w-full"
        >
          Confirm
        </Button>
      </div>
    </Modal>
  );
}
