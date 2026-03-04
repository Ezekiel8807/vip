'use client';

import { createContext, PropsWithChildren, useContext, useMemo } from 'react';
import { useGetUser } from '@/features/dashboard/hooks/queries';

interface IUserContext {
  user: UserData | undefined;
  isUserLoading: boolean;
}

const UserContext = createContext<IUserContext | undefined>(undefined);

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) throw new Error('UserContext was used outside of UserContextProvider');
  return context;
};

export default function UserProvider({ children }: PropsWithChildren) {
  const { data: userData, isLoading: isUserLoading } = useGetUser();

  const value = useMemo<IUserContext>(
    () => ({
      user: userData?.data,
      isUserLoading,
    }),
    [isUserLoading, userData]
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}
