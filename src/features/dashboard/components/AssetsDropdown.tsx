'use client';

import useDetectClickOut from '@/hooks/useDetectClickOut';
import { getCoinDetails } from '@/lib/helpers/getCoinDetails';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface AssetsDropdownProps {
  rates: RateData[];
  walletsBalance: WalletBalancesResponse['data'];
  selectedAsset: RateData | null;
  onChange: (value: RateData) => void;
}

interface DropdownSelectProps {
  selectedAsset: RateData | null;
  walletsBalance: WalletBalancesResponse['data'];
}

function DropdownSelect({ selectedAsset, walletsBalance }: DropdownSelectProps) {
  if (selectedAsset) {
    const { name } = selectedAsset;
    const { CoinLogo: SelectedCoinLogo, coinNetwork: selectedCoinNetwork } = getCoinDetails(name);
    return (
      <div className="flex items-center gap-2">
        <SelectedCoinLogo />
        <div>
          <p className="text-left text-xs uppercase">
            {selectedCoinNetwork} ({name})
          </p>
          <p className="text-left text-xs leading-6">
            Available Balance: {walletsBalance[name]} {name?.toUpperCase()}
          </p>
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

export default function AssetsDropwown({
  rates,
  selectedAsset,
  onChange,
  walletsBalance,
}: AssetsDropdownProps) {
  const { triggerRef, nodeRef, open, setOpen } = useDetectClickOut<HTMLDivElement>();

  return (
    <div className="relative">
      <button
        ref={triggerRef}
        type="button"
        className="flex w-full items-center justify-between bg-[#F9F9F9] p-3 dark:bg-[#121212]"
      >
        <DropdownSelect selectedAsset={selectedAsset} walletsBalance={walletsBalance} />
        <ChevronDown
          size={16}
          className={cn(
            'shrink-0 transition-all duration-300',
            open ? 'scale-y-[-1]' : '-scale-y-1'
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            ref={nodeRef}
            className="rounded-10 primary-border absolute top-full z-10 mt-2 w-full overflow-hidden border bg-white shadow-md dark:bg-[#0A0A0A]"
          >
            <div className="space-y-2 p-4">
              {rates.map(({ name, rate, usdRate }) => {
                const { CoinLogo: OptionsCoinLogo, coinNetwork: optionsCoinNetwork } =
                  getCoinDetails(name);
                return (
                  <button
                    key={name}
                    type="button"
                    className={cn(
                      'flex w-full items-center justify-between rounded-[0.625rem] border p-2.5',
                      selectedAsset?.name === name
                        ? 'border-primary-blue bg-[rgba(135,190,255,0.12)]'
                        : 'primary-border'
                    )}
                    onClick={() => {
                      onChange({ name, rate, usdRate });
                      setOpen(false);
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <OptionsCoinLogo />
                      <div>
                        <p className="text-sm font-semibold">{optionsCoinNetwork}</p>
                        <p className="text-left text-xs text-tertiary-placeholder">
                          {name.toUpperCase()}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col justify-between">
                      <p className="text-xs font-bold">
                        {' '}
                        {walletsBalance[name]} {name?.toUpperCase()}
                      </p>
                      <p className="text-[0.625rem] text-grey-3">Balance</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
