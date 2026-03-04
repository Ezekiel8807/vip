import { renderHook } from '@testing-library/react';
import { useUserProfile } from '../useUserProfile';

// Mock the UserProvider
jest.mock('@/providers/UserProvider', () => ({
  useUser: jest.fn()
}));

describe('useUserProfile', () => {
  const mockUseUser = require('@/providers/UserProvider').useUser;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return loading state when user is loading', () => {
    mockUseUser.mockReturnValue({
      user: null,
      isUserLoading: true
    });

    const { result } = renderHook(() => useUserProfile());

    expect(result.current.isLoading).toBe(true);
    expect(result.current.user).toBe(null);
    expect(result.current.error).toBe(null);
  });

  it('should process user data correctly', () => {
    mockUseUser.mockReturnValue({
      user: {
        user: {
          firstName: 'Jane',
          lastName: 'Smith',
          customerLevel: 3
        }
      },
      isUserLoading: false
    });

    const { result } = renderHook(() => useUserProfile());

    expect(result.current.isLoading).toBe(false);
    expect(result.current.user).toEqual({
      firstName: 'Jane',
      lastName: 'Smith',
      customerLevel: 3,
      initials: 'JS',
      fullName: 'Jane Smith',
      tier: 'Tier 3'
    });
    expect(result.current.error).toBe(null);
  });

  it('should return null when no user data is available', () => {
    mockUseUser.mockReturnValue({
      user: null,
      isUserLoading: false
    });

    const { result } = renderHook(() => useUserProfile());

    expect(result.current.isLoading).toBe(false);
    expect(result.current.user).toBe(null);
    expect(result.current.error).toBe(null);
  });

  it('should handle invalid user data and return error', () => {
    mockUseUser.mockReturnValue({
      user: {
        user: {
          firstName: '',
          lastName: 'Smith',
          customerLevel: 3
        }
      },
      isUserLoading: false
    });

    const { result } = renderHook(() => useUserProfile());

    expect(result.current.isLoading).toBe(false);
    expect(result.current.user).toBe(null);
    expect(result.current.error).toBe('Failed to process user profile data');
  });
});