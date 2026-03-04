import Popover, { usePopover } from '@/components/Popover';
import PopoverContent from '@/components/Popover/PopoverContent';
import PopoverTrigger from '@/components/Popover/PopoverTrigger';
import { getCoinDetails } from '@/lib/helpers/getCoinDetails';
import { cn } from '@/lib/utils';
import { FaCaretDown } from 'react-icons/fa';

interface SwapListProps {
  selectedWallet: CoinType | null;
  onChange: (coin: CoinType) => void;
  wallets: CoinType[];
  // walletsBalance: WalletBalancesResponse['data'];
}

function DropdownSelect({
  selectedWallet,
  // walletsBalance,
}: {
  selectedWallet: CoinType | null;
  // walletsBalance: WalletBalancesResponse['data'];
}) {
  if (selectedWallet) {
    const { CoinLogo, coinNetwork } = getCoinDetails(selectedWallet);
    return (
      <div className="flex items-center gap-2">
        <CoinLogo />
        <div className="flex items-center gap-1 text-xs font-medium uppercase">
          <p>{coinNetwork}</p>
          <p>({selectedWallet})</p>
          {/* <p className="whitespace-nowrap text-left text-xs">
            Available Balance:{' '}
            {formatAmount(walletsBalance?.[selectedWallet?.toLowerCase() as CoinType])}{' '}
            {selectedWallet?.toUpperCase()}
          </p> */}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <div className="text-[#DADADA] dark:text-black/50">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="35"
          height="35"
          viewBox="0 0 35 35"
          fill="none"
        >
          <rect y="0.573486" width="34.6403" height="33.853" rx="4.72368" fill="currentColor" />
        </svg>
      </div>
      <div className="flex flex-col justify-between">
        <p className="text-left text-xs">Select Wallet</p>
        <p className="text-left text-xs opacity-30">Tap to select</p>
      </div>
    </div>
  );
}

function SwapListComponent({
  selectedWallet,
  onChange,
  wallets,
  //  walletsBalance
}: SwapListProps) {
  const { open, setOpen } = usePopover();

  return (
    <div className="relative flex-1">
      <PopoverTrigger className="flex w-full items-center gap-1">
        <DropdownSelect
          selectedWallet={selectedWallet}
          // walletsBalance={walletsBalance}
        />
        <FaCaretDown
          size={16}
          className={cn(
            'shrink-0 transition-all duration-300',
            open ? 'scale-y-[-1]' : '-scale-y-1'
          )}
        />
      </PopoverTrigger>

      <PopoverContent
        isSwapList
        className="rounded-10 primary-border mb-10 mt-4 max-h-[300px] overflow-y-auto border bg-white shadow-md dark:bg-[#121212]"
      >
        <div className="space-y-2 p-4">
          {wallets.map((wallet) => {
            const { CoinLogo } = getCoinDetails(wallet);
            return (
              <button
                key={wallet}
                type="button"
                className={cn(
                  'flex w-full items-center justify-between rounded-[0.625rem] border p-2.5',
                  selectedWallet === wallet
                    ? 'border-primary-blue bg-[rgba(135,190,255,0.12)]'
                    : 'primary-border'
                )}
                onClick={() => {
                  onChange(wallet);
                  setOpen(false);
                }}
              >
                <div className="flex items-center gap-2">
                  <CoinLogo />
                  <div>
                    {/* <p className="text-left text-sm font-semibold">{coinNetwork}</p> */}
                    {/* <p className="text-left text-xs text-tertiary-placeholder"> */}
                    <p className="text-left text-sm font-semibold">{wallet.toUpperCase()}</p>
                  </div>
                </div>
                <div className="flex flex-col justify-between">
                  {/* <p className="text-right text-xs font-bold">
                    {formatAmount(walletsBalance?.[wallet.toLowerCase() as CoinType])}
                  </p>
                  <p className="text-right text-[0.625rem] text-grey-3">Balance</p> */}
                </div>
              </button>
            );
          })}
        </div>
      </PopoverContent>
    </div>
  );
}

export default function SwapList({
  selectedWallet,
  onChange,
  wallets,
  // walletsBalance,
}: SwapListProps) {
  return (
    <Popover>
      <SwapListComponent
        selectedWallet={selectedWallet}
        onChange={onChange}
        wallets={wallets}
        // walletsBalance={walletsBalance}
      />
    </Popover>
  );
}
