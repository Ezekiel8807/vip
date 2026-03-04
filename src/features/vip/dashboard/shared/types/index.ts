// Shared TypeScript interfaces for dashboard components

export interface UserProfileData {
  firstName: string;
  lastName: string;
  customerLevel: number;
  initials: string;
  fullName: string;
  tier: string;
}

export interface InvestmentData {
  activeInvestment: number;
  currency: string;
  lastUpdated: Date;
}

export interface WeeklyStatsData {
  weeklyDeposit: number;
  weeklyReturns: number;
}

export interface ProvisionData {
  id: string | number;
  type: 'Deposit' | 'Earned';
  date: string;
  amount: number;
  rate?: number;
  status: 'Active' | 'Completed';
}

// Type alias for compatibility with existing VipTransaction interface
export type VipTransaction = ProvisionData;

export interface DashboardData {
  user: UserProfileData | null;
  investments: InvestmentData;
  weeklyStats: WeeklyStatsData;
  provisions: ProvisionData[];
  isLoading: boolean;
  error: string | null;
}

// Component Props Interfaces

export interface DashboardHeaderProps {
  user: UserProfileData | null;
  isLoading?: boolean;
}

export interface UserWelcomeProps {
  fullName: string;
  initials: string;
  tier: string;
  isLoading?: boolean;
}

export interface VipBadgeProps {
  tier: string;
  className?: string;
}

export interface ActiveInvestmentsProps {
  investment: InvestmentData;
  isLoading?: boolean;
  onViewDeposit?: () => void;
}

export interface InvestmentCardProps {
  amount: number;
  currency: string;
  isLoading?: boolean;
}

export interface ViewDepositLinkProps {
  href: string;
  onClick?: () => void;
}

export interface WeeklyStatsProps {
  stats: WeeklyStatsData;
  isLoading?: boolean;
}

export interface StatsPillProps {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  value: string | number;
  type: 'currency' | 'percentage';
}

export interface RecentProvisionsProps {
  provisions: ProvisionData[];
  isLoading?: boolean;
  onInitiateProvision?: () => void;
}

export interface ProvisionsListProps {
  provisions: ProvisionData[];
}

export interface EmptyProvisionsProps {
  onInitiate: () => void;
}

// Hook Return Types

export interface DashboardDataHook {
  data: DashboardData;
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

export interface UserProfileHook {
  user: UserProfileData | null;
  isLoading: boolean;
  error: string | null;
}

export interface InvestmentStatsHook {
  investments: InvestmentData;
  weeklyStats: WeeklyStatsData;
  isLoading: boolean;
  error: string | null;
}