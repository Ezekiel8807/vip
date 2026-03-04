import Popover, { usePopover } from '@/components/Popover';
import PopoverContent from '@/components/Popover/PopoverContent';
import PopoverTrigger from '@/components/Popover/PopoverTrigger';
import { getCoinDetails } from '@/lib/helpers/getCoinDetails';
import { cn } from '@/lib/utils';
import { ChevronDown } from 'lucide-react';

interface WalletsProps {
  selectedWallet?: CoinType;
  onChange: (coin: CoinType) => void;
  assetsList: AssetList[];
}

function DropdownSelect({
  selectedWallet,
  // walletBalance,
}: {
  selectedWallet?: CoinType;
  // walletBalance: number;
}) {
  if (selectedWallet) {
    const { CoinLogo } = getCoinDetails(selectedWallet);
    return (
      <div className="flex items-center gap-2">
        <CoinLogo />
        <div>
          <p className="text-left font-medium uppercase">{selectedWallet}</p>
          {/* <p className="text-left text-xs">
            Available Balance: {formatAmount(walletBalance)} {selectedWallet?.toUpperCase()}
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

function WalletComponent({ selectedWallet, onChange, assetsList }: WalletsProps) {
  const { open, setOpen } = usePopover();

  return (
    <div className="relative flex-1">
      <PopoverTrigger className="justify- flex w-full items-center gap-2.5 bg-[#F9F9F9] p-3 dark:bg-[#131313] max-md:rounded-md max-md:border max-md:border-[#C2C4CF33] max-md:dark:border-[#e9ebf133]">
        <DropdownSelect
          selectedWallet={selectedWallet}
          // walletBalance={
          //   assetsList.find((asset) => asset.currency === selectedWallet)?.balance || 0
          // }
        />
        <ChevronDown
          size={16}
          className={cn(
            'shrink-0 transition-all duration-300 dark:text-white/80',
            open ? 'scale-y-[-1]' : '-scale-y-1'
          )}
        />
      </PopoverTrigger>

      <PopoverContent className="rounded-10 primary-border absolute top-full z-[9999] mt-2 max-h-[300px] w-full overflow-y-auto overflow-x-hidden border bg-white shadow-md dark:bg-[#121212]">
        <div className="space-y-2 p-4">
          {assetsList.map((asset) => {
            const { CoinLogo, coinNetwork } = getCoinDetails(asset.currency);
            return (
              <button
                key={asset.currency}
                type="button"
                className={cn(
                  'flex w-full items-center justify-between rounded-[0.625rem] border p-2.5 hover:bg-primary-blue/10 dark:hover:bg-[#C2C4CF33]/10',
                  selectedWallet === asset.currency?.toLowerCase()
                    ? 'border-primary-blue bg-[rgba(135,190,255,0.12)] dark:border-[#C2C4CF33]'
                    : 'primary-border'
                )}
                onClick={() => {
                  onChange(asset.currency?.toLowerCase() as CoinType);
                  setOpen(false);
                }}
              >
                <div className="flex items-center gap-2">
                  <CoinLogo />
                  <div className="flex items-center gap-1 text-sm font-semibold">
                    <p>{coinNetwork.toUpperCase()}</p> <p>({asset.currency?.toUpperCase()})</p>
                  </div>
                </div>
                <div className="flex flex-col justify-between">
                  <p className="text-right text-xs font-bold">{asset.balance}</p>
                  <p className="text-right text-[0.625rem] text-grey-3">Balance</p>
                </div>
              </button>
            );
          })}
        </div>
      </PopoverContent>
    </div>
  );
}

export default function Wallets({ selectedWallet, onChange, assetsList }: WalletsProps) {
  return (
    <Popover>
      <WalletComponent
        selectedWallet={selectedWallet}
        onChange={onChange}
        assetsList={assetsList}
      />
    </Popover>
  );
}
