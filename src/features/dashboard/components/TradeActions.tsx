'use client';

import KycPendingModal from '@/components/KycPendingModal';
import Modal from '@/components/Modal';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { useUser } from '@/providers/UserProvider';
import ArrowDown from '@/public/images/arrow-down.svg';
import ArrowsRepeat from '@/public/images/arrow-repeat.svg';
import Download from '@/public/images/download.svg';
import ExternalLink from '@/public/images/external-link.svg';
import MessagesSend from '@/public/images/messages-send.svg';
import PlusBox from '@/public/images/plus-box.svg';
import { usePathname, useSearchParams } from 'next/navigation';
import { useRouter } from 'nextjs-toploader/app';
import { useCallback, useState } from 'react';
import BuyModal from './BuyModal';
import CompleteYourKyc from './CompleteYourKyc';
import DepositModal from './DepositModal';
import NairaTopUpModal from './NairaTopUpModal';
import SellModal from './SellModal';
import SwapModal from './SwapModal';
import WithdrawModal from './WithdrawModal';

enum TradeModal {
  Buy = 'buy',
  CoinDeposit = 'coin-deposit',
  Sell = 'sell',
  Withdraw = 'withdraw',
  Swap = 'swap',
  None = 'none',
  Kyc2 = 'kyc2',
  NairaDeposit = 'naira-deposit',
}

interface NavLink {
  label: string;
  icon: typeof MessagesSend;
  modal: TradeModal;
}

const navLinks: NavLink[] = [
  {
    label: 'Deposit',
    icon: PlusBox,
    modal: TradeModal.NairaDeposit,
  },
  {
    label: 'Buy',
    icon: Download,
    modal: TradeModal.Buy,
  },
  {
    label: 'Sell',
    icon: MessagesSend,
    modal: TradeModal.Sell,
  },
  {
    label: 'Swap',
    icon: ArrowsRepeat,
    modal: TradeModal.Swap,
  },
  {
    label: 'Withdraw',
    icon: ExternalLink,
    modal: TradeModal.Withdraw,
  },
  {
    label: 'Deposit',
    icon: ArrowDown,
    modal: TradeModal.CoinDeposit,
  },
];

export default function TradeActions({
  defaultAsset,
  isWalletBalance,
}: {
  defaultAsset?: CoinType;
  isWalletBalance?: boolean;
}) {
  // const [activeTradeModal, setActiveTradeModal] = useState<TradeModal>(TradeModal.None);
  const [showKycModal, setShowKycModal] = useState<boolean>(false);
  // const [showKyc3RequiredFor, setShowKyc3RequiredFor] = useState<NavLink | null>(null);
  const [showKycPendingModal, setShowKycPendingModal] = useState<boolean>(false);
  const router = useRouter();
  const { user } = useUser();
  const { toast } = useToast();

  const searchParams = useSearchParams();
  const pathname = usePathname();
  const activeTradeModal = searchParams.get('modal') || TradeModal.None;

  const handleClick = useCallback(
    (action: NavLink) => {
      // const isLevel3RequiredAction = action.modal === TradeModal.Withdraw;

      if (!user) {
        toast({
          title: 'Failed to retrieve KYC status',
          description: 'Please try again later',
        });
        return;
      }
      if (
        user.user.level2VerificationStatus === 'not-verified' ||
        user.user.level2VerificationStatus === 'failed'
      ) {
        setShowKycModal(true);
        return;
      }
      if (user.user.level2VerificationStatus === 'pending') {
        setShowKycPendingModal(true);
        return;
      }
      // if (
      //   ['not-verified', 'failed'].includes(user.user.level3VerificationStatus) &&
      //   isLevel3RequiredAction
      // ) {
      //   setShowKyc3RequiredFor(action);
      //   return;
      // }
      // if (user.user.level3VerificationStatus === 'pending' && isLevel3RequiredAction) {
      //   setShowKycPendingModal(true);
      //   return;
      // }
      // setActiveTradeModal(action.modal);
      // Update URL instead
      const params = new URLSearchParams(searchParams.toString());
      params.set('modal', action.modal);
      router.push(`${pathname}?${params.toString()}`);
    },
    [toast, user, searchParams, pathname, router]
  );

  const handleCloseModal = () => {
    // setActiveTradeModal(TradeModal.None);
    // Removes the modal from URL
    const params = new URLSearchParams(searchParams.toString());
    params.delete('modal');
    router.push(`${pathname}?${params.toString()}`);

    // setShowKyc3RequiredFor(null);
    setShowKycPendingModal(false);
  };

  return (
    <>
      <div className="hide-scrollbar flex w-full gap-2 overflow-x-auto">
        {(defaultAsset === 'ngn' ? [navLinks[0]] : navLinks.slice(1)).map((action) => (
          <button
            type="button"
            key={action.label}
            onClick={() => handleClick(action)}
            className={cn(
              'mx-auto flex min-w-[63px] flex-1 flex-col items-center justify-center gap-3 rounded-lg p-1.5 sm:flex-row sm:px-2.5 sm:py-3',
              isWalletBalance ? 'bg-gray-800 hover:bg-gray-700' : 'bg-[#3B599840] hover:bg-gray-800'
            )}
          >
            <action.icon className="shrink-0" />
            <span className="text-xs font-medium text-white sm:text-sm">{action.label}</span>
          </button>
        ))}
      </div>

      {/* Modals */}

      <NairaTopUpModal
        open={activeTradeModal === TradeModal.NairaDeposit}
        onClose={handleCloseModal}
      />
      <BuyModal
        defaultAsset={defaultAsset}
        open={activeTradeModal === TradeModal.Buy}
        onClose={handleCloseModal}
      />
      <SellModal
        // defaultAsset={defaultAsset}
        open={activeTradeModal === TradeModal.Sell}
        onClose={handleCloseModal}
      />
      <SwapModal
        defaultAsset={defaultAsset}
        open={activeTradeModal === TradeModal.Swap}
        onClose={handleCloseModal}
      />
      <WithdrawModal
        // defaultAsset={defaultAsset}
        open={activeTradeModal === TradeModal.Withdraw}
        onClose={handleCloseModal}
      />
      <DepositModal
        open={activeTradeModal === TradeModal.CoinDeposit}
        onClose={handleCloseModal}
        defaultAsset={defaultAsset}
      />
      <Modal
        open={showKycModal}
        onClose={() => {
          setShowKycModal(false);
        }}
      >
        <CompleteYourKyc />
      </Modal>
      {/* <Modal open={Boolean(showKyc3RequiredFor)} onClose={() => setShowKyc3RequiredFor(null)}>
        <UpgradeYourAccount
          featureName={showKyc3RequiredFor?.label || ''}
          onContinue={() => {
            router.push(PATHS.kycVerification.index);
            setShowKyc3RequiredFor(null);
          }}
        />
      </Modal> */}
      <KycPendingModal
        showKycPendingModal={showKycPendingModal}
        setShowKycPendingModal={setShowKycPendingModal}
      />
    </>
  );
}
