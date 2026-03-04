import Assets from '@/features/dashboard/components/Assets';
import TradeActionPanel from '@/features/dashboard/components/TradeActionPanel';
import Transactions from '@/features/dashboard/components/Transactions';
// import Updates from './_components/Updates';
// import Carousel from './_components/SliderMessages';
import Container from '@/components/Container';
import AssetsAndTransactions from '@/features/dashboard/components/AssetsAndTransactions';
import AssetsLoader from '@/features/dashboard/components/AssetsLoader';
import DownloadApp from '@/features/dashboard/components/DownloadApp';
import TradeActionPanelLoader from '@/features/dashboard/components/TradeActionPanelLoader';
import TransactionsLoader from '@/features/dashboard/components/TransactionsLoader';
import { Suspense } from 'react';
import SwapExBanner from '@/features/dashboard/components/SwapExBanner';

export default async function Dashboard() {
  return (
    <Container className="sm:bg-white lg:bg-[#f4f4f4] lg:pt-6">
      <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col gap-6 lg:grid lg:grid-cols-[1fr,370px]">
        <div className="flex flex-col gap-6">
          <Suspense fallback={<TradeActionPanelLoader />}>
            <TradeActionPanel />
          </Suspense>
          <div className="hidden h-full max-h-[600px] lg:block">
            <Suspense fallback={<TransactionsLoader />}>
              <Transactions />
            </Suspense>
          </div>
        </div>
        <div className="z-10 flex flex-col gap-6 overflow-hidden">
          <div className="hidden lg:block">
            <Suspense fallback={<AssetsLoader />}>
              <Assets />
            </Suspense>
          </div>
          <div className="lg:hidden">
            <Suspense fallback={<AssetsLoader />}>
              <AssetsAndTransactions />
            </Suspense>
          </div>
          {/* <Updates /> */}
          {/* <Carousel /> */}
          {/* <Link href={PATHS.bpayexBusiness} target="_blank" rel="noopener noreferrer">
            <div className="relative mx-auto h-[8.75rem] w-full max-w-[23.125rem] overflow-hidden rounded-2xl">
              <Image fill src={BpayexBusiness} alt="Bpayex Business" className="object-cover" />
            </div>
          </Link> */}
          <div className="flex flex-col gap-4 md:flex-row lg:flex-col lg:gap-6">
            <SwapExBanner />
            <DownloadApp />
          </div>
        </div>
      </div>
    </Container>
  );
}
