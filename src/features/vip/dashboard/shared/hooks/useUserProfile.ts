import { useMemo } from 'react';
import { useUser } from '@/providers/UserProvider';
import type { UserProfileData, UserProfileHook } from '../types';
import {
  validateUserData,
  generateUserInitials,
  concatenateNames,
  formatTier
} from '../utils/formatters';

/**
 * Custom hook for processing user data from UserProvider context
 * Extracts and processes user data with derived fields (initials, fullName, tier)
 * 
 * Requirements: FR6.2, DR1.2
 */
export function useUserProfile(): UserProfileHook {
  const { user: userData, isUserLoading } = useUser();

  const processedUser = useMemo<UserProfileData | null>(() => {
    if (!userData?.user) {
      return null;
    }

    try {
      // Validate the raw user data
      const validatedUser = validateUserData(userData.user);
      
      // Generate derived fields
      const initials = generateUserInitials(validatedUser.firstName, validatedUser.lastName);
      const fullName = concatenateNames(validatedUser.firstName, validatedUser.lastName);
      const tier = formatTier(validatedUser.customerLevel);

      return {
        firstName: validatedUser.firstName,
        lastName: validatedUser.lastName,
        customerLevel: validatedUser.customerLevel,
        initials,
        fullName,
        tier
      };
    } catch (error) {
      console.warn('User profile processing failed:', error);
      return null;
    }
  }, [userData]);

  const error = useMemo(() => {
    if (!isUserLoading && userData?.user && !processedUser) {
      return 'Failed to process user profile data';
    }
    return null;
  }, [isUserLoading, userData, processedUser]);

  return {
    user: processedUser,
    isLoading: isUserLoading,
    error
  };
}