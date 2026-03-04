'use client';

import { getCoinDetails } from '@/lib/helpers/getCoinDetails';
import { cn } from '@/lib/utils';
import { Eye, EyeOff } from 'lucide-react';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import convertScientificToDecimal from '@/lib/helpers/convertScientificAmountToDecimal';
import TradeActions from './TradeActions';

interface WalletBalanceProps {
  selectedAsset: CoinType;
  user: User;
  rates: RatesResponse;
}

export default function WalletBalance({ rates, selectedAsset, user }: WalletBalanceProps) {
  const { assetName } = useParams<{ assetName: CoinType }>();
  const isNaira = assetName === 'ngn';
  const [showBalance, setShowBalance] = useState<boolean>(false);
  const { imageUrl } = getCoinDetails(selectedAsset);
  const balance = useMemo(
    () => user?.wallet.find((w) => w.currency === selectedAsset),
    [user, selectedAsset]
  );

  const buyRate = rates.data.buy.find((rate) => rate.name === selectedAsset)?.rate || 0;

  const sellRate = rates.data.sell.find((rate) => rate.name === selectedAsset)?.rate || 0;

  return (
    <div
      className={cn('flex flex-1 items-center gap-3 space-y-4 rounded-3xl py-5', {
        'bg-[#003F87] px-6': isNaira,
      })}
    >
      {!isNaira ? (
        <div className="flex w-full flex-col items-center justify-center gap-4">
          {' '}
          <p className="pb-4 text-sm font-semibold uppercase">WALLET BALANCE</p>
          <Image
            src={imageUrl}
            className="size-[4.5rem] rounded-full object-cover"
            alt={selectedAsset}
            height={72}
            width={72}
          />
          <div className="">
            <p className="text-[2.063rem] font-bold leading-none">
              {convertScientificToDecimal(balance?.amount || 0)} {selectedAsset.toUpperCase()}
            </p>

            <p className="py-.5 mx-auto mt-1 w-fit bg-[#f2f2f2] px-1 text-xs text-[#244367]">
              ~ ${balance?.amountUSD}
            </p>
          </div>
          <div className="my-2 flex gap-3">
            <p className="rounded-md bg-[#dfdfdf] px-2 py-1 text-xs font-bold text-support-alte">
              Buy at {buyRate}/$
            </p>
            <p className="rounded-md bg-[#2B2B2B] px-2 py-1 text-xs font-bold text-primary-sky">
              Sell at {sellRate}/$
            </p>
          </div>
          <TradeActions isWalletBalance />
        </div>
      ) : (
        <div className="flex-1 space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-xs uppercase text-grey-1-background">WALLET BALANCE</p>
            <button
              type="button"
              className="-my-2 rounded-full p-2 text-grey-1-background hover:bg-primary-blue/50"
              onClick={() => setShowBalance(!showBalance)}
            >
              {showBalance && <EyeOff size={16} />}
              {!showBalance && <Eye size={16} />}
            </button>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-[2.063rem] font-bold leading-none text-white">
              {showBalance ? `₦${balance?.amount.toLocaleString()}` : '*******'}
            </p>

            {showBalance && (
              <p className="w-fit bg-black/5 px-1.5 text-center text-tertiary-light-blue">
                ~ ${balance?.amountUSD.toLocaleString()}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
