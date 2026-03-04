// Utility functions for formatting and validation

import type { ProvisionData } from '../types';

/**
 * Formats a number as currency with proper locale formatting
 * @param amount - The amount to format
 * @param currency - The currency code (default: 'USD')
 * @returns Formatted currency string
 */
export function formatCurrency(amount: number, currency: string = 'USD'): string {
  if (!isFinite(amount) || isNaN(amount)) {
    return '$0.00';
  }
  
  return amount.toLocaleString(undefined, {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

/**
 * Formats a number as percentage
 * @param value - The percentage value
 * @returns Formatted percentage string
 */
export function formatPercentage(value: number): string {
  if (!isFinite(value) || isNaN(value)) {
    return '0%';
  }
  
  return `${value}%`;
}

/**
 * Generates user initials from first and last name
 * @param firstName - User's first name
 * @param lastName - User's last name
 * @returns Two-character initials string
 */
export function generateUserInitials(firstName: string, lastName: string): string {
  if (!firstName || !lastName) {
    return 'DA'; // Default fallback
  }
  
  const firstInitial = firstName.charAt(0).toUpperCase();
  const lastInitial = lastName.charAt(0).toUpperCase();
  
  return `${firstInitial}${lastInitial}`;
}

/**
 * Validates and sanitizes a string field
 * @param value - The value to validate
 * @param fieldName - The name of the field for error messages
 * @returns Validated string
 */
export function validateString(value: any, fieldName: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new Error(`Invalid ${fieldName}: must be a non-empty string`);
  }
  return value.trim();
}

/**
 * Validates a number within a range
 * @param value - The value to validate
 * @param min - Minimum allowed value
 * @param max - Maximum allowed value
 * @returns Validated number
 */
export function validateNumber(value: any, min: number, max: number): number {
  const num = Number(value);
  if (isNaN(num) || !isFinite(num) || num < min || num > max) {
    throw new Error(`Invalid number: must be between ${min} and ${max}`);
  }
  return num;
}

/**
 * Validates a currency amount
 * @param value - The amount to validate
 * @returns Validated currency amount
 */
export function validateCurrency(value: any): number {
  const amount = Number(value);
  if (isNaN(amount) || !isFinite(amount) || amount < 0) {
    return 0.00;
  }
  return amount;
}

/**
 * Concatenates first and last name with proper spacing
 * @param firstName - User's first name
 * @param lastName - User's last name
 * @returns Full name string
 */
export function concatenateNames(firstName: string, lastName: string): string {
  return `${firstName.trim()} ${lastName.trim()}`;
}

/**
 * Formats customer level as tier string
 * @param customerLevel - The customer level number
 * @returns Formatted tier string
 */
export function formatTier(customerLevel: number): string {
  return `Tier ${customerLevel}`;
}

/**
 * Gets current timestamp
 * @returns Current Date object
 */
export function getCurrentTimestamp(): Date {
  return new Date();
}

/**
 * Validates user data structure
 * @param userData - Raw user data from API
 * @returns Validated user data or throws error
 */
export function validateUserData(userData: any): {
  firstName: string;
  lastName: string;
  customerLevel: number;
} {
  if (!userData || typeof userData !== 'object') {
    throw new Error('Invalid user data: must be an object');
  }

  const firstName = validateString(userData.firstName, 'firstName');
  const lastName = validateString(userData.lastName, 'lastName');
  const customerLevel = validateNumber(userData.customerLevel, 1, 10);

  return { firstName, lastName, customerLevel };
}

/**
 * Validates investment data structure
 * @param investmentData - Raw investment data from API
 * @returns Validated investment data
 */
export function validateInvestmentData(investmentData: any): {
  activeInvestment: number;
  weeklyDeposit?: number;
  weeklyReturns?: number;
} {
  if (!investmentData || typeof investmentData !== 'object') {
    return { activeInvestment: 0 };
  }

  const activeInvestment = validateCurrency(investmentData.activeInvestment);
  const weeklyDeposit = investmentData.weeklyDeposit ? validateCurrency(investmentData.weeklyDeposit) : undefined;
  const weeklyReturns = investmentData.weeklyReturns ? Number(investmentData.weeklyReturns) : undefined;

  return { activeInvestment, weeklyDeposit, weeklyReturns };
}

/**
 * Validates provision data array
 * @param provisions - Raw provisions data from API
 * @returns Validated provisions array
 */
export function validateProvisions(provisions: any): ProvisionData[] {
  if (!Array.isArray(provisions)) {
    return [];
  }

  return provisions.filter(provision => {
    try {
      return (
        provision &&
        typeof provision === 'object' &&
        (typeof provision.id === 'string' || typeof provision.id === 'number') &&
        ['Deposit', 'Earned'].includes(provision.type) &&
        typeof provision.date === 'string' &&
        typeof provision.amount === 'number' &&
        provision.amount >= 0 &&
        ['Active', 'Completed'].includes(provision.status)
      );
    } catch {
      return false;
    }
  });
}