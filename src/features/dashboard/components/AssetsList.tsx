'use client';

import KycPendingModal from '@/components/KycPendingModal';
import Modal from '@/components/Modal';
import { PATHS } from '@/constants/paths';
import AssetsLoader from '@/features/dashboard/components/AssetsLoader';
import { getCoinDetails } from '@/lib/helpers/getCoinDetails';
import { useUser } from '@/providers/UserProvider';
import { useRouter } from 'nextjs-toploader/app';
import { useState } from 'react';
import { LuDot } from 'react-icons/lu';
import convertScientificToDecimal from '@/lib/helpers/convertScientificAmountToDecimal';
import { useGetRatesQuery } from '../hooks/queries';
import UpgradeYourAccount from './UpgradeYourAccount';

const ratesOrder: CoinType[] = ['btc', 'eth', 'usdt', 'ngn'];

export default function AssetsList() {
  const [showLevel3RequiredFor, setShowLevel3RequiredFor] = useState<string | null>(null);
  const [showKycPendingModal, setShowKycPendingModal] = useState<boolean>(false);
  const { user, isUserLoading } = useUser();
  const { data: getRates, isLoading: isRatesLoading } = useGetRatesQuery();
  const router = useRouter();

  const handleClick = (name: CoinType) => {
    if (user?.user?.level2VerificationStatus === 'pending') {
      setShowKycPendingModal(true);
      return;
    }

    if (user?.user?.level2VerificationStatus !== 'verified') {
      setShowLevel3RequiredFor(getCoinDetails(name).coinNetwork);
      return;
    }

    router.push(PATHS.walletDetails.index(name));
  };

  if (isUserLoading || isRatesLoading) return <AssetsLoader />;

  if (user && getRates)
    return (
      <>
        <KycPendingModal
          showKycPendingModal={showKycPendingModal}
          setShowKycPendingModal={setShowKycPendingModal}
        />
        <Modal open={Boolean(showLevel3RequiredFor)} onClose={() => setShowLevel3RequiredFor(null)}>
          <UpgradeYourAccount
            featureName={`${showLevel3RequiredFor} Wallet`}
            onContinue={() => router.push(PATHS.kycVerification.index)}
          />
        </Modal>
        <ul className="mt-2 space-y-2">
          {user?.user?.wallet
            .sort((a, b) => ratesOrder.indexOf(a.currency) - ratesOrder.indexOf(b.currency))
            .map(({ currency, amount, amountUSD, amountNGN }) => {
              const { CoinLogo, coinNetwork } = getCoinDetails(currency as CoinType);
              const marketRate =
                getRates.data.sell.find((rate) => rate.name === currency)?.usdRate || 0;
              return (
                <li key={currency}>
                  <button
                    type="button"
                    onClick={() => handleClick(currency)}
                    className="primary-border flex w-full items-center justify-between rounded-[0.625rem] border bg-opacity-20 p-2.5 hover:bg-primary-blue/10"
                  >
                    <div className="flex items-center gap-2">
                      <CoinLogo />
                      <div>
                        <p className="text-left text-sm font-semibold">{coinNetwork}</p>

                        <div className="flex items-center gap-1">
                          <p className="text-left text-xs text-tertiary-placeholder">
                            {currency.toUpperCase()}
                          </p>
                          {currency !== 'ngn' && (
                            <>
                              <LuDot className="dark:text-tertiary-placeholder" />
                              <p className="text-xs font-semibold text-tertiary-placeholder">
                                $
                                {marketRate.toLocaleString(undefined, { maximumFractionDigits: 4 })}
                              </p>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    {currency !== 'ngn' && (
                      <div className="flex flex-col justify-between">
                        <p className="text-right text-xs font-bold">
                          {convertScientificToDecimal(amount)} {currency.toUpperCase()}
                        </p>
                        <p className="text-right text-[0.625rem] text-grey-3">${amountUSD}</p>
                      </div>
                    )}
                    {currency === 'ngn' && (
                      <div className="flex flex-col justify-between">
                        <p className="text-right text-xs font-bold">{amountNGN.toLocaleString()}</p>
                        <p className="text-right text-[0.625rem] text-grey-3">
                          ${amountUSD.toLocaleString()}
                        </p>
                      </div>
                    )}
                  </button>
                </li>
              );
            })}
        </ul>
      </>
    );

  return <div className="grid place-content-center py-10 text-sm">Failed to load assets</div>;
}
