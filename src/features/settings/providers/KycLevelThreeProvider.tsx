'use client';

import { createContext, Dispatch, SetStateAction, useContext, useMemo, useState } from 'react';

interface IKycLevelThreeContext {
  kycData: KycThreePayload | null;
  setKycData: Dispatch<SetStateAction<KycThreePayload | null>>;
}

const KycLevelThreeContext = createContext<IKycLevelThreeContext | undefined>(undefined);

export const useKycThree = () => {
  const context = useContext(KycLevelThreeContext);
  if (!context) {
    throw new Error('useKycThree must be used within a KycLevelThreeProvider');
  }
  return context;
};

export default function KycLevelThreeProvider({ children }: { children: React.ReactNode }) {
  const [kycData, setKycData] = useState<KycThreePayload | null>(null);

  const value = useMemo<IKycLevelThreeContext>(
    () => ({
      kycData,
      setKycData,
    }),
    [kycData]
  );
  return <KycLevelThreeContext.Provider value={value}>{children}</KycLevelThreeContext.Provider>;
}
