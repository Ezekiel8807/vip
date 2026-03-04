import { Metadata } from 'next';
import Container from '@/components/Container';
import AllAssetTransactions from '@/features/dashboard/components/AllAssetTransaction';

export const metadata: Metadata = {
  title: 'Transaction History',
};

export default function Page() {
  return (
    <Container className="max-h-svh overflow-hidden px-0 sm:bg-white xl:max-h-[calc(100svh-5rem)] xl:bg-[#f4f4f4]">
      <AllAssetTransactions />
    </Container>
  );
}
