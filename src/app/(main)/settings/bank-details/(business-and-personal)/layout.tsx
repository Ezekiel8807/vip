import SectionHeader from '@/components/SectionHeader';
import React from 'react';
import Tabs from '@/features/settings/components/Tabs';
import Container from '@/components/Container';

export default function layout({ children }: { children: React.ReactNode }) {
  return (
    <Container>
      <SectionHeader title="Bank Details" showBackButton />
      <div className="bg-card-background mx-auto max-w-fit space-y-3.5 rounded-2xl py-6 sm:mx-0 sm:mt-8 sm:px-6 xl:space-y-8">
        <p className="text-sm leading-6">Update payouts transferred to your account</p>
        <Tabs />
        {children}
      </div>
    </Container>
  );
}
