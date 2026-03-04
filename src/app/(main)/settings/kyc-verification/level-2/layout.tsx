import KycLevelsWrapper from '@/features/settings/components/KycLevelsWrapper';
import KycLevelThreeProvider from '@/features/settings/providers/KycLevelThreeProvider';
import React from 'react';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <KycLevelThreeProvider>
      <KycLevelsWrapper>{children}</KycLevelsWrapper>
    </KycLevelThreeProvider>
  );
}
