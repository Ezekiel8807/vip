import dayjs from 'dayjs';
import { isValidPhoneNumber } from 'react-phone-number-input';
import { z } from 'zod';
import {
  DEFAULT_COIN_DECIMAL_PRECISION,
  FIAT_DECIMAL_PRECISION,
} from '@/constants/defaultDecimalPrecision';
import { SelectedCurrency } from './types';

type DynamicCurrency = SelectedCurrency | CoinType;

interface BuyAndSellValidationProps {
  balance?: number;
  ngnToUsdRate?: number;
  assetToUsdRate?: number;
  selectedCurrency?: DynamicCurrency;
  minUsd?: number;
  maxUsd?: number;
  selectedCoinSymbol?: string;
  minCoin?: number;
  maxCoin?: number;
  decimalPrecision?: number;
}

const requiredString = z.string().trim().min(1, 'Required');
const passwordSchema = z
  .string()
  .regex(/^.{8,}$/, 'At Least 8 Characters')
  .regex(/[a-z]/g, 'Lowercase Letter (a-z)')
  .regex(/[A-Z]/g, 'Uppercase Letter (A-Z)')
  .regex(/[0-9]/g, 'Numbers (0-9)')
  .regex(/^(?=.*[~`!@#$%^&*()--+={}[\]|\\:;"'<>,.?/_₹]).*$/, 'Special Character (#,*)');

export const validation = {
  // Auth
  createAccount: z.object({
    firstName: requiredString,
    lastName: requiredString,
    email: requiredString.email('Invalid email'),
    password: passwordSchema,
    referralCode: z.string().optional(),
  }),
  login: z.object({
    email: requiredString.email('Invalid email'),
    password: requiredString,
  }),
  bvnVerification: z.object({
    idNumber: requiredString,
  }),
  completeProfile: z
    .object({
      username: requiredString,
      phoneNumber: requiredString,
      dob: requiredString,
    })
    .refine((data) => isValidPhoneNumber(data.phoneNumber), {
      message: 'Invalid phone number',
      path: ['phoneNumber'],
    }),
  verifyLoginTwoFa: z.object({
    email: requiredString,
    otp: requiredString,
  }),
  forgotPassword: z.object({
    email: requiredString.email('Invalid email'),
  }),
  resetPassword: z
    .object({
      password: passwordSchema,
      confirmPassword: requiredString,
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: 'Password must match',
      path: ['confirmPassword'],
    }),

  // Dashboard
  governmentIdUpload: z.object({
    idType: requiredString,
    idNumber: requiredString,
    idImage: requiredString,
  }),
  nairaTopUp: ({ minLimit, maxLimit }: { minLimit?: number; maxLimit?: number }) =>
    z.object({
      amount: requiredString

        .refine((val) => !Number.isNaN(Number(val)), {
          message: 'Amount must be a valid number',
        })
        .refine(
          (val) => {
            if (!minLimit) return true;
            return Number(val) >= minLimit;
          },
          {
            message: `Minimum deposit is ₦${minLimit?.toLocaleString()}`,
          }
        )
        .refine(
          (val) => {
            if (!maxLimit) return true;
            return Number(val) <= maxLimit;
          },
          {
            message: `Maximum deposit is ₦${maxLimit?.toLocaleString()}`,
          }
        )
        .refine(
          (val) => {
            const decimalPart = val.split('.')[1];
            return !decimalPart || decimalPart.length <= 2;
          },
          {
            message: 'Amount can only have up to 2 decimal places',
          }
        ),
    }),
  withdraw: ({
    balance,
    type,
    minWithdrawal,
  }: {
    balance: number | undefined;
    type: 'external' | 'username' | 'default-bank';
    minWithdrawal?: number;
  }) =>
    z.object({
      address: type === 'external' ? requiredString : z.string().optional(),
      username: type === 'username' ? requiredString : z.string().optional(),
      transferNote: z.string().optional(),
      withdrawalAmount: requiredString
        .refine((value) => Number(value) > 0, 'Amount must be greater than 0')
        .refine(
          (value) => minWithdrawal === undefined || Number(value) >= minWithdrawal,
          `Minimum withdrawal is ${minWithdrawal}`
        )
        .refine(
          (value) => balance === undefined || Number(value) <= balance,
          'Insufficient balance'
        ),
    }),
  sell: (props: BuyAndSellValidationProps) => {
    const {
      balance,
      selectedCurrency,
      ngnToUsdRate,
      assetToUsdRate,
      selectedCoinSymbol,
      minCoin,
      maxCoin,
      decimalPrecision,
    } = props;

    let minLimit: number | undefined;
    let maxLimit: number | undefined;
    let currencySymbol: string = '$';
    const assetToNgnRate: number = (assetToUsdRate || 0) * (ngnToUsdRate || 0);

    const isCoinSelected =
      selectedCoinSymbol &&
      selectedCurrency?.toString().toUpperCase() === selectedCoinSymbol.toUpperCase();

    if (selectedCurrency === SelectedCurrency.NGN) {
      minLimit = minCoin && assetToNgnRate ? minCoin * assetToNgnRate : minCoin;
      maxLimit = maxCoin && assetToNgnRate ? maxCoin * assetToNgnRate : maxCoin;
      currencySymbol = '₦';
    } else if (
      selectedCurrency === SelectedCurrency.USD ||
      selectedCurrency === SelectedCurrency.USDT
    ) {
      minLimit = minCoin && assetToUsdRate ? minCoin * assetToUsdRate : minCoin;
      maxLimit = maxCoin && assetToUsdRate ? maxCoin * assetToUsdRate : maxCoin;
      currencySymbol = '$';
    } else if (isCoinSelected) {
      minLimit = minCoin;
      maxLimit = maxCoin;
      currencySymbol = selectedCurrency.toString() || 'COIN';
    }

    const calculateCoinAmount = (amount: number) => {
      let requiredCoin: number;
      const precision = DEFAULT_COIN_DECIMAL_PRECISION;

      if (isCoinSelected) {
        requiredCoin = amount;
      } else if (selectedCurrency === SelectedCurrency.NGN) {
        requiredCoin = amount / (assetToNgnRate || Infinity);
      } else {
        requiredCoin = amount / (assetToUsdRate || Infinity);
      }

      return parseFloat(requiredCoin.toFixed(precision));
    };

    return z.object({
      amount: requiredString.refine(
        (value) => {
          const amount = Number(value);
          if (amount <= 0) return false;

          if (minLimit && amount < minLimit) return false;
          if (maxLimit && amount > maxLimit) return false;

          if (balance !== undefined) {
            const amountInCoin = calculateCoinAmount(amount);

            if (amountInCoin > balance) return false;
          }

          return true;
        },
        (value) => {
          const amount = Number(value);
          const precision = isCoinSelected ? decimalPrecision : FIAT_DECIMAL_PRECISION;

          if (amount <= 0) {
            return { message: 'Amount must be greater than 0' };
          }

          if (minLimit && amount < minLimit) {
            return {
              message: `Minimum amount is ${currencySymbol}${minLimit.toFixed(precision)}`,
            };
          }

          if (maxLimit && amount > maxLimit) {
            return {
              message: `Maximum amount is ${currencySymbol}${maxLimit.toFixed(precision)}`,
            };
          }

          if (balance !== undefined) {
            const amountInCoin = calculateCoinAmount(amount);
            if (amountInCoin > balance) {
              return { message: 'Insufficient balance' };
            }
          }

          return { message: 'Amount is invalid' };
        }
      ),
    });
  },

  buy: (props: BuyAndSellValidationProps) => {
    const {
      balance,
      selectedCurrency,
      ngnToUsdRate,
      assetToUsdRate,
      minUsd,
      maxUsd,
      selectedCoinSymbol,
      minCoin,
      maxCoin,
      decimalPrecision,
    } = props;

    let minLimit: number | undefined;
    let maxLimit: number | undefined;
    let currencySymbol: string = '$';

    const isCoinSelected =
      selectedCoinSymbol &&
      selectedCurrency?.toString().toUpperCase() === selectedCoinSymbol.toUpperCase();

    if (selectedCurrency === SelectedCurrency.NGN) {
      // NGN input: use NGN equivalent of USD limits
      minLimit = ngnToUsdRate && minUsd ? minUsd * ngnToUsdRate : minUsd;
      maxLimit = ngnToUsdRate && maxUsd ? maxUsd * ngnToUsdRate : maxUsd;
      currencySymbol = '₦';
    } else if (
      selectedCurrency === SelectedCurrency.USD ||
      selectedCurrency === SelectedCurrency.USDT
    ) {
      minLimit = minUsd;
      maxLimit = maxUsd;
      currencySymbol = '$';
    } else if (isCoinSelected) {
      minLimit = minCoin;
      maxLimit = maxCoin;

      currencySymbol = selectedCurrency.toString() || 'COIN';
    }

    const calculateNgnCost = (amount: number) => {
      if (selectedCurrency === SelectedCurrency.NGN) {
        return amount;
      }

      let usdEquivalent: number;
      if (isCoinSelected) {
        usdEquivalent = amount * (assetToUsdRate || 0);
      } else {
        usdEquivalent = amount;
      }

      return Math.ceil(usdEquivalent * (ngnToUsdRate || 0));
    };

    return z.object({
      amount: requiredString.refine(
        (value) => {
          const amount = Number(value);
          if (amount <= 0) return false;

          if (minLimit && amount < minLimit) return false;
          if (maxLimit && amount > maxLimit) return false;

          if (balance !== undefined) {
            const amountInNgn = calculateNgnCost(amount);
            if (amountInNgn > balance) return false;
          }

          return true;
        },
        (value) => {
          const amount = Number(value);

          const precision = isCoinSelected ? decimalPrecision : FIAT_DECIMAL_PRECISION;

          if (amount <= 0) {
            return { message: 'Amount must be greater than 0' };
          }

          if (minLimit && amount < minLimit) {
            return {
              message: `Minimum amount is ${currencySymbol}${minLimit.toFixed(precision)}`,
            };
          }

          if (maxLimit && amount > maxLimit) {
            return {
              message: `Maximum amount is ${currencySymbol}${maxLimit.toFixed(precision)}`,
            };
          }

          if (balance !== undefined) {
            const amountInNgn = calculateNgnCost(amount);
            if (amountInNgn > balance) {
              return { message: 'Insufficient balance' };
            }
          }

          return { message: 'Amount is invalid' };
        }
      ),
    });
  },
  swap: ({
    balance,
    minAmount,
    maxAmount,
    selectedCoin,
  }: {
    balance: number;
    minAmount?: number;
    maxAmount?: number;
    selectedCoin?: string;
  }) =>
    z.object({
      amount: z
        .string()
        .min(1, 'Amount is required')
        .refine((value) => !Number.isNaN(Number(value)) && Number(value) > 0, {
          message: 'Amount must be greater than 0',
        })
        .refine((value) => Number(value) <= balance, {
          message: 'Insufficient balance',
        })
        .refine(
          (value) => {
            if (minAmount === undefined) return true;
            return Number(value) >= minAmount;
          },
          {
            message: `Minimum amount is ${minAmount} ${selectedCoin?.toUpperCase()}`,
          }
        )
        .refine(
          (value) => {
            if (maxAmount === undefined) return true;
            return Number(value) <= maxAmount;
          },
          {
            message: `Maximum amount is ${maxAmount} ${selectedCoin?.toUpperCase()}`,
          }
        ),
    }),

  // Mobile Top-up
  localMobileTopUp: z
    .object({
      phoneNumber: requiredString,
      networkProvider: requiredString,
      currency: requiredString,
      topUpType: z.enum(['airtime', 'data']),
      amount: requiredString,
      dataVariation: z.string().optional(),
    })
    .refine(
      (data) => {
        // If data, dataVariation is required
        if (data.topUpType === 'data') {
          return !!data.dataVariation && data.dataVariation.length > 0;
        }
        return true;
      },
      {
        message: 'Please select a data plan',
        path: ['dataVariation'],
      }
    ),
  globalMobileTopUp: z.object({
    phoneNumber: requiredString,
    currency: requiredString,
    amount: requiredString,
  }),
  // Bonuses
  redeemBonuses: z.object({
    amount: requiredString,
    cashDestination: requiredString,
  }),

  // Settings
  addBusinessBankAccount: z.object({
    companyName: requiredString,
    companyType: requiredString,
    rcNumber: requiredString,
  }),

  // kycResidentialAddress: z.object({
  //   streetAddress: requiredString,
  //   city: requiredString,
  //   lga: requiredString,
  //   state: requiredString,
  //   country: requiredString,
  //   postalCode: requiredString,
  //   proofOfAddressType: requiredString,
  //   proofOfAddressDocument: requiredString,
  // }),

  changePassword: z
    .object({
      oldPassword: requiredString,
      newPassword: passwordSchema,
      confirmPassword: requiredString,
    })
    .refine((data) => data.newPassword === data.confirmPassword, {
      message: 'Passwords must match',
      path: ['confirmPassword'],
    }),

  updateProfile: z
    .object({
      firstName: z.string(),
      lastName: z.string(),
      username: requiredString,
      phoneNumber: requiredString,
      dob: requiredString,
    })
    .refine((data) => isValidPhoneNumber(data.phoneNumber), {
      message: 'Invalid phone number',
      path: ['phoneNumber'],
    }),

  deleteAccountConfirmation: z.object({
    token: requiredString,
  }),
  twoFaConfirmation: z.object({
    token: requiredString,
  }),

  createPin: z
    .object({
      pin: z.string().min(6, 'PIN must be 6 digits'),
      confirmPin: z.string().min(6, 'PIN must be 6 digits'),
    })
    .refine((data) => data.pin === data.confirmPin, {
      message: 'PIN must match',
      path: ['confirmPin'],
    }),
  changePin: z.object({
    oldPin: z.string().min(6, 'PIN must be 6 digits'),
    newPin: z.string().min(6, 'PIN must be 6 digits'),
  }),
  exportTransactions: z
    .object({
      startDate: requiredString,
      endDate: requiredString,
    })
    .refine((data) => dayjs(data.endDate).isAfter(dayjs(data.startDate)), {
      message: 'Start date must be before end date',
      path: ['startDate'],
    }),
  exportTransactionStatement: z.object({
    startDate: requiredString,
    endDate: requiredString,
  }),
};

export type CreateAccountValues = z.infer<typeof validation.createAccount>;
export type CompleteProfileValues = z.infer<typeof validation.completeProfile>;
export type LoginValues = z.infer<typeof validation.login>;
export type BvnVerificationValues = z.infer<typeof validation.bvnVerification>;
export type VerifyLoginTwoFaValues = z.infer<typeof validation.verifyLoginTwoFa>;
export type ResetPasswordValues = z.infer<typeof validation.resetPassword>;
export type ForgotPasswordValues = z.infer<typeof validation.forgotPassword>;
export type AddBusinessAccountValues = z.infer<typeof validation.addBusinessBankAccount>;
export type ChangePasswordValues = z.infer<typeof validation.changePassword>;
export type UpdateProfileValues = z.infer<typeof validation.updateProfile>;
export type DeleteAccountConfirmationValues = z.infer<typeof validation.deleteAccountConfirmation>;
export type TwoFaConfirmationValues = z.infer<typeof validation.twoFaConfirmation>;
export type GovernmentIdUploadValues = z.infer<typeof validation.governmentIdUpload>;
export type NairaTopUpValues = z.infer<ReturnType<typeof validation.nairaTopUp>>;
export type WithdrawValues = z.infer<ReturnType<typeof validation.withdraw>>;
export type SellValues = z.infer<ReturnType<typeof validation.sell>>;
export type SwapValues = z.infer<ReturnType<typeof validation.swap>>;
export type BuyValues = z.infer<ReturnType<typeof validation.buy>>;
export type ChangePinValues = z.infer<typeof validation.changePin>;
export type CreatePinValues = z.infer<typeof validation.createPin>;
export type ExportTransactionsValues = z.infer<typeof validation.exportTransactionStatement>;
export type ExportTransactionStatementValues = z.infer<
  typeof validation.exportTransactionStatement
>;
export type RedeemBonusesValues = z.infer<typeof validation.redeemBonuses>;
export type LocalTopUpFormValues = z.infer<typeof validation.localMobileTopUp>;
export type GlobalTopUpFormValues = z.infer<typeof validation.globalMobileTopUp>;
// export type KycResidentialAddressValues = z.infer<typeof validation.kycResidentialAddress>;
