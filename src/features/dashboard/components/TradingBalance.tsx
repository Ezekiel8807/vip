'use client';

import { useUser } from '@/providers/UserProvider';
import ArrowBarUp from '@/public/images/arrow-bar-up.svg';
import { Eye, EyeOff } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function TradingBalance() {
  const [showBalance, setShowBalance] = useState<boolean>(false);
  const [currency, setCurrency] = useState<Currency>('NGN');
  const { user } = useUser();

  useEffect(() => {
    if (user) {
      setCurrency(user.user.preferences.currency);
    }
  }, [user]);

  const currencySign = currency.toLowerCase() === 'ngn' ? '₦' : '$';

  return (
    <div className="space-y-4 rounded-3xl bg-[#3B599840] py-6 pl-4 pr-2">
      <div className="flex items-center justify-between">
        <p className="text-xs uppercase text-white">WALLET BALANCE</p>
        <button
          type="button"
          className="-my-2 rounded-full p-2 text-white/80 hover:bg-white/15"
          onClick={() => setShowBalance(!showBalance)}
        >
          {showBalance && <EyeOff size={16} />}
          {!showBalance && <Eye size={16} />}
        </button>
      </div>
      <div className="flex items-center justify-between">
        <p className="text-[2.063rem] font-bold leading-none text-white">
          {showBalance
            ? `${currencySign}${user?.totalWalletBalance?.[currencySign === '₦' ? 'ngn' : 'usd'].toLocaleString()}`
            : '*******'}
        </p>
        <button
          type="button"
          className="rounded-lg bg-[#0808081A] px-2 py-1 text-xs text-white/80 hover:bg-white/15"
          onClick={() => setCurrency((prev) => (prev === 'NGN' ? 'USD' : 'NGN'))}
        >
          {currencySign === '$' ? 'USD' : 'NGN'}
        </button>
      </div>
      <div className="2 inline-flex gap-0 bg-white/5 p-1 px-1">
        <ArrowBarUp />
        <p className="text- text-xs text-[#CEE4FF]">
          {currencySign === '$'
            ? user?.totalTransactions?.totalPayout.usd.toLocaleString()
            : user?.totalTransactions?.totalPayout.ngn.toLocaleString()}{' '}
          Payout
        </p>
      </div>
    </div>
  );
}
