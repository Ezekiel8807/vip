import { Metadata } from 'next';
import SectionHeader from '@/components/SectionHeader';
import Container from '@/components/Container';
import Tabs from '@/features/activities/components/Tabs';

export const metadata: Metadata = {
  title: 'Activities',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <Container>
      <SectionHeader title="Activities" />
      <div className="relative flex w-full flex-1 flex-col space-y-4 overflow-hidden rounded-xl bg-white pt-6 dark:bg-[#121212] sm:mt-8 sm:p-6 sm:dark:bg-[#0A0A0A]">
        <Tabs />
        {children}
      </div>
    </Container>
  );
}
