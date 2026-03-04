import { renderHook } from '@testing-library/react';
import { useDashboardData } from '../useDashboardData';

// Mock the UserProvider
jest.mock('@/providers/UserProvider', () => ({
  useUser: jest.fn()
}));

// Mock the data imports
jest.mock('@/features/vip/data', () => ({
  VIP_DASHBOARD_STATS: {
    activeInvestment: 25567.00,
    weeklyDeposit: 45000.00,
    weeklyReturns: 4,
  },
  VIP_PROVISIONS: [
    {
      title: 'Today',
      items: [
        { id: '1', type: 'Deposit', date: 'Jan 02, 2026', rate: 2, amount: 45500.90, status: 'Active' }
      ]
    }
  ]
}));

describe('useDashboardData', () => {
  const mockUseUser = require('@/providers/UserProvider').useUser;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return loading state initially', () => {
    mockUseUser.mockReturnValue({
      user: null,
      isUserLoading: true
    });

    const { result } = renderHook(() => useDashboardData());

    expect(result.current.isLoading).toBe(true);
    expect(result.current.data.user).toBe(null);
  });

  it('should process dashboard data when user is loaded', () => {
    mockUseUser.mockReturnValue({
      user: {
        user: {
          firstName: 'John',
          lastName: 'Doe',
          customerLevel: 5
        }
      },
      isUserLoading: false
    });

    const { result } = renderHook(() => useDashboardData());

    expect(result.current.isLoading).toBe(false);
    expect(result.current.data.user).toEqual({
      firstName: 'John',
      lastName: 'Doe',
      customerLevel: 5,
      initials: 'JD',
      fullName: 'John Doe',
      tier: 'Tier 5'
    });
    expect(result.current.data.investments.activeInvestment).toBe(25567.00);
    expect(result.current.data.weeklyStats.weeklyDeposit).toBe(45000.00);
  });

  it('should handle invalid user data gracefully', () => {
    mockUseUser.mockReturnValue({
      user: {
        user: {
          firstName: '',
          lastName: 'Doe',
          customerLevel: 5
        }
      },
      isUserLoading: false
    });

    const { result } = renderHook(() => useDashboardData());

    expect(result.current.isLoading).toBe(false);
    expect(result.current.data.user).toBe(null);
    expect(result.current.data.investments.activeInvestment).toBe(25567.00);
  });
});