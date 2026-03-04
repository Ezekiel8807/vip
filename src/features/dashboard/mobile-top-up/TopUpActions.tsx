'use client';

import { cn } from '@/lib/utils';
import MessagesSend from '@/public/images/messages-send.svg';
import PlusBox from '@/public/images/plus-box.svg';
import { usePathname, useSearchParams } from 'next/navigation';
import { useRouter } from 'nextjs-toploader/app';
import { useCallback } from 'react';
import MobileTopUpModal from './MobileTopUpModal';

enum TopUpModal {
  MOBILE_TOP_UP = 'mobile-top-up',
  NONE = 'none',
}

interface NavLink {
  label: string;
  icon: typeof MessagesSend;
  modal: TopUpModal;
}

const navLinks: NavLink[] = [
  {
    label: 'Mobile Top-up',
    icon: PlusBox,
    modal: TopUpModal.MOBILE_TOP_UP,
  },
];

export default function TopUpActions() {
  const router = useRouter();
  // const [activeTradeModal, setActiveTradeModal] = useState<TradeModal>(TradeModal.None);
  // const [showKycModal, setShowKycModal] = useState<boolean>(false);
  // const [showKyc3RequiredFor, setShowKyc3RequiredFor] = useState<NavLink | null>(null);
  // const [showKycPendingModal, setShowKycPendingModal] = useState<boolean>(false);

  // const { user } = useUser();
  // const { toast } = useToast();

  const searchParams = useSearchParams();
  const pathname = usePathname();
  const activeTradeModal = searchParams.get('modal') || TopUpModal.NONE;

  const handleClick = useCallback(
    (action: NavLink) => {
      // const isLevel3RequiredAction = action.modal === TradeModal.Withdraw;

      // if (!user) {
      //   toast({
      //     title: 'Failed to retrieve KYC status',
      //     description: 'Please try again later',
      //   });
      //   return;
      // }
      // if (user.user.level2VerificationStatus === 'not-verified') {
      //   setShowKycModal(true);
      //   return;
      // }
      // if (user.user.level2VerificationStatus === 'pending') {
      //   setShowKycPendingModal(true);
      //   return;
      // }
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
    [searchParams, pathname, router]
  );

  const handleCloseModal = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('modal');
    router.push(`${pathname}?${params.toString()}`);

    // setShowKyc3RequiredFor(null);
    // setShowKycPendingModal(false);
  };

  return (
    <>
      <div className="hide-scrollbar flex w-full gap-2 overflow-x-auto">
        {navLinks.map((action) => (
          <button
            type="button"
            key={action.label}
            onClick={() => handleClick(action)}
            className={cn(
              'mx-auto flex min-w-[63px] flex-1 flex-col items-center justify-center gap-3 rounded-lg bg-[#3B599840] p-1.5 hover:bg-gray-800 sm:flex-row sm:px-2.5 sm:py-3'
            )}
          >
            <action.icon className="shrink-0" />
            <span className="text-xs font-medium text-white sm:text-sm">{action.label}</span>
          </button>
        ))}
      </div>

      {/* Modals */}

      <MobileTopUpModal
        open={activeTradeModal === TopUpModal.MOBILE_TOP_UP}
        onClose={handleCloseModal}
      />

      {/* <Modal
        open={showKycModal}
        onClose={() => {
          setShowKycModal(false);
        }}
      >
        <CompleteYourKyc />
      </Modal>
      <Modal open={Boolean(showKyc3RequiredFor)} onClose={() => setShowKyc3RequiredFor(null)}>
        <UpgradeYourAccount
          featureName={showKyc3RequiredFor?.label || ''}
          onContinue={() => {
            router.push(PATHS.kycVerification.index);
            setShowKyc3RequiredFor(null);
          }}
        />
      </Modal>
      <KycPendingModal
        showKycPendingModal={showKycPendingModal}
        setShowKycPendingModal={setShowKycPendingModal}
      /> */}
    </>
  );
}
