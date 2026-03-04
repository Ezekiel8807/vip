import { useState, useEffect, useCallback } from 'react';
import { useUser } from '@/providers/UserProvider';
import { VIP_DASHBOARD_STATS, VIP_PROVISIONS } from '@/features/vip/data';
import type { DashboardData, DashboardDataHook } from '../types';
import {
  validateUserData,
  validateInvestmentData,
  validateProvisions,
  generateUserInitials,
  concatenateNames,
  formatTier,
  getCurrentTimestamp
} from '../utils/formatters';

/**
 * Custom hook for managing all dashboard data
 * Integrates with UserProvider context and processes VIP_DASHBOARD_STATS data
 * Handles loading states and error handling
 * 
 * Requirements: FR6.1, FR6.4, FR7.1
 */
export function useDashboardData(): DashboardDataHook {
  const { user: userData, isUserLoading } = useUser();
  
  const [state, setState] = useState<DashboardData>({
    user: null,
    investments: {
      activeInvestment: 0,
      currency: 'USD',
      lastUpdated: new Date()
    },
    weeklyStats: {
      weeklyDeposit: 0,
      weeklyReturns: 0
    },
    provisions: [],
    isLoading: true,
    error: null
  });

  const processData = useCallback(async () => {
    try {
      setState(prev => ({ ...prev, isLoading: true, error: null }));

      // Process user data if available
      let processedUser = null;
      if (userData?.user) {
        try {
          const validatedUser = validateUserData(userData.user);
          processedUser = {
            firstName: validatedUser.firstName,
            lastName: validatedUser.lastName,
            customerLevel: validatedUser.customerLevel,
            initials: generateUserInitials(validatedUser.firstName, validatedUser.lastName),
            fullName: concatenateNames(validatedUser.firstName, validatedUser.lastName),
            tier: formatTier(validatedUser.customerLevel)
          };
        } catch (error) {
          console.warn('User data validation failed:', error);
          // Continue with null user data rather than failing completely
        }
      }

      // Process investment and weekly stats data from VIP_DASHBOARD_STATS
      const validatedInvestments = validateInvestmentData(VIP_DASHBOARD_STATS);
      const processedInvestments = {
        activeInvestment: validatedInvestments.activeInvestment,
        currency: 'USD',
        lastUpdated: getCurrentTimestamp()
      };

      const processedWeeklyStats = {
        weeklyDeposit: validatedInvestments.weeklyDeposit || 0,
        weeklyReturns: validatedInvestments.weeklyReturns || 0
      };

      // Process provisions data from VIP_PROVISIONS
      const allProvisions = VIP_PROVISIONS.flatMap(section => section.items);
      const processedProvisions = validateProvisions(allProvisions);

      // Update state with processed data
      setState({
        user: processedUser,
        investments: processedInvestments,
        weeklyStats: processedWeeklyStats,
        provisions: processedProvisions,
        isLoading: false,
        error: null
      });

    } catch (error) {
      console.error('Dashboard data processing failed:', error);
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Failed to load dashboard data'
      }));
    }
  }, [userData]);

  // Process data when user data changes or on mount
  useEffect(() => {
    if (!isUserLoading) {
      processData();
    }
  }, [isUserLoading, processData]);

  const refetch = useCallback(() => {
    processData();
  }, [processData]);

  return {
    data: state,
    isLoading: state.isLoading || isUserLoading,
    error: state.error,
    refetch
  };
}