'use client';

import CopyButton from '@/components/CopyButton';
import { useUser } from '@/providers/UserProvider';
import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { PATHS } from '@/constants/paths';
import { QUERY_KEYS } from '@/constants/queryKeys';
import { truncateTransactionId } from '@/lib/helpers/truncateTransactionId';
import TradeActionPanelLoader from './TradeActionPanelLoader';
import WalletBalance from './TradingBalance';
import TradeActions from './TradeActions';
import WalletAddressSelector from './WalletAddressSelector';
import TopUpActions from '../mobile-top-up/TopUpActions';

export default function TradeActionPanel() {
  const { user } = useUser();
  const searchParams = useSearchParams();

  const queryClient = useQueryClient();
  useEffect(() => {
    if (searchParams.get('refresh') === 'true') {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.getUser] });

      window.history.replaceState({}, '', PATHS.dashboard);
    }
  }, [searchParams, queryClient]);

  if (!user) return <TradeActionPanelLoader />;

  return (
    <div className="relative">
      <div className="-mx-6 flex flex-col gap-6 rounded-b-3xl bg-black px-6 pb-6 pt-3 lg:-mx-0 lg:rounded-3xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="grid size-9 place-content-center rounded-full bg-[#0060CD] text-sm font-medium uppercase text-white">
              {user?.user?.firstName[0]}
              {user?.user?.lastName[0]}
            </div>
            <div>
              <p className="font-bold text-white">Hi, {user?.user?.firstName} </p>
              {user?.user?.userprofile.username && (
                <div className="flex items-center gap-1">
                  <p className="text-xs text-[#F4F4F4]">
                    {truncateTransactionId(
                      PATHS.createAccountWithReferral(user?.user?.userprofile.username).replace(
                        'https://',
                        ''
                      )
                    )}
                  </p>
                  <CopyButton
                    value={PATHS.createAccountWithReferral(user?.user?.userprofile.username)}
                    className="text-white/60"
                  />
                </div>
              )}
            </div>
          </div>
          {/* <div>
            <p className="text-sm text-[#E0C224]">🔥 Master Trader</p>
            <p className="text-right text-xs text-white">878/1000</p>
            </div> */}
        </div>
        <WalletAddressSelector />
        <WalletBalance />
        <TradeActions />
        <TopUpActions />
      </div>
    </div>
  );
}
