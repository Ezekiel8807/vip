/** Utils */

interface ApiError {
  message: string;
  statusCode: number;
}

type CoinType = 'usdt' | 'eth' | 'btc' | 'ngn' | 'sol' | 'bnb' | 'trx' | 'usdc';

interface GasFee {
  bpayexGasFee: number;
}

interface NairaTopUpData {
  accountName: string;
  accountNumber: string;
  bankName: string;
  youReceive: string;
  youSend: string;
}

interface NairaTopUpResponse {
  data: NairaTopUpData;
}

interface AssetList {
  currency: CoinType;
  fullName: string;
  balance: number;
  networks: AssetNetwork[];
}

type AssetNetworkName = 'btc' | 'eth' | 'usdt' | 'erc20' | 'trc20' | 'bep20';

type AssetNetworkValue = 'btc' | 'eth' | 'trx' | 'bsx';

interface AssetNetwork {
  name: AssetNetworkName;
  value: AssetNetworkValue;
}

type AssetCurrency = {
  currency: CoinType;
  networks: AssetNetwork[];
};

type AssetCurrencyResponse = AssetCurrency[];

/** Auth */

interface SignUpPayload {
  email: string;
}
interface SendOtpPayload {
  email: string;
}
interface VerifyOtpPayload {
  otp: string;
}

interface ValidateAccountNumberPayload {
  accountNumber: string;
  bankCode: string;
}

interface LoginResponse {
  message:
    | 'An authentication token has been sent to your email to continue your login.'
    | 'Enter your 2FA token'
    | 'User found';
  data: {
    data: User;
    token: string;
  };
}

interface VerifyEmailResponse {
  data: {
    data: User;
    token: string;
  };
}

interface ForgotPasswordReponse {
  message: string;
}

/** Dashboard */

type NotificationCount = { all: number; message: number; transaction: number; update: number };

interface UserData {
  user: User;
  unreadNotificationsCount: NotificationCount;
  totalTransactions: TotalTransactions;
  totalWalletBalance: {
    usd: number;
    ngn: number;
  };
}
interface UserProfileResponse {
  data: UserData;
}

interface TotalTransactions {
  totalPayout: {
    ngn: number;
    usd: number;
  };
}

type KycVerificationStatus = 'verified' | 'not-verified' | 'pending' | 'failed';

type TwoFaType = 'email' | 'google_auth';

type UserTheme = 'light' | 'dark' | 'system';
interface User {
  _id: string;
  email: string;
  __v: number;
  createdAt: string;
  customerLevel: number;
  email_confirmed: boolean;
  firstName: string;
  isArchived: boolean;
  isRegisteredBusiness: boolean;
  preferences: {
    currency: 'NGN' | 'USD';
    theme: UserTheme;
    notification: {
      inAppMessages: boolean;
      tradeNotification: boolean;
      emailTransaction: boolean;
    };
  };
  lastLogin: string;
  lastLoginIp: string;
  lastName: string;
  level2VerificationStatus: KycVerificationStatus;
  level3VerificationStatus: KycVerificationStatus;
  loginAdminToken: string | null;
  loginAdminTokenExpires: string | null;
  pin: string | null;
  referralClaimed: boolean;
  referralPoints: number;
  referrals: string[];
  role: string;
  status: string;
  transactionPin: string | null;
  trustedDevices: string[];
  updatedAt: string;
  userprofile: UserProfile;
  userStates: UserStates;
  user2fa: TwoFaType | null;
  wallet: {
    currency: CoinType;
    amount: number;
    amountUSD: number;
    amountNGN: number;
  }[];
}

interface UserProfile {
  dob: string;
  bank_details: BankDetail[];
  businessDetails: BankDetail[] | null;
  preferredBank: PreferredBank;
  username: string;
  phone_number: string;
}

interface KycThreePayload {
  idType: string;
  idNumber: string;
  idImage: string;
  userImage: string;
}
// interface KycThreePayload {
//   idType: 'nin' | 'passport' | 'drivers_license';
//   idImage: string;
//   userImage: string;
// }
interface NairaDepositPayload {
  amount: number;
}

interface WalletBalancesResponse {
  data: {
    [key in CoinType]: number;
  };
}

interface CreateSwapQuotePayload {
  source: CoinType;
  target: CoinType;
  amount: number;
}

interface SwappableCoinsResponse {
  coin: Uppercase<CoinType>;
  swappableCoins: Uppercase<CoinType>[];
  count: number;
}

interface SwapQuote {
  rate: number;
  side: 'BUY' | 'SELL';
  quoteId: string;
  source: CoinType;
  target: CoinType;
  sourceId: string;
  targetId: string;
  amount: number;
  amountReceived: number;
  expiresIn: number;
  expiryDate: string;
}
interface CreateSwapQuoteResponse {
  data: SwapQuote;
}

interface AcceptSwapQuotePayload {
  quoteId: string;
  rate: number;
  source: CoinType;
  target: CoinType;
  amount: number;
  amountReceived: number;
}

interface ExternalWalletWithdrawalPayload {
  currency: CoinType;
  network: AssetNetworkValue;
  address?: string;
  username?: string;
  amount: number;
  pin: string;
  otp: string;
}

interface SellAssetPayload {
  currency: CoinType;
  amount: number;
  pin: string;
  otp: string;
}

interface BuyAssetPayload {
  currency: CoinType;
  amount: number;
}

interface ConfirmTransactionPayload {
  type: 'buy' | 'sell' | 'internal-send' | 'external-send';
  amount: number;
  currency: CoinType;
  network?: AssetNetworkValue;
  username?: string;
}

interface ConfirmTransactionData {
  transactionType: string;
  amount: number;
  currency: CoinType;
  amountUSD: number;
  amountNGN: number;
  gasFee?: GasFee;
  total?: number;
  rate?: number;
}

interface ConfirmTransactionResponse {
  data: ConfirmTransactionData;
}
/** Transactions */

interface RateData {
  name: CoinType;
  rate: string;
  usdRate: number;
}

interface ExportTransactionPayload {
  category: 'sell' | 'wallet';
  asset?: CoinType;
  startDate?: string;
  endDate?: string;
}

interface RatesResponse {
  data: {
    sell: RateData[];
    buy: RateData[];
  };
}

type Network = { name: string; value: string; minWithdrawal: number; gasFee: number };
interface AssetDataResponse {
  data: {
    assetusdRate: number;
    precisionDecimals: number;
    usdngnRate: number;
    maxBuyAmount: number;
    minBuyAmount: number;
    maxSellAmount: number;
    minSellAmount: number;
    networks: Network[];

    // for username withdrawal
    // For deposit limits
    maximum: number;
    minimum: number;
  };
}

interface DetectNetworkProvider {
  name: string;
  country: {
    isoName: string;
    name: string;
  };
  operatorId: number;
  logoUrls: string[];
}
interface Operator {
  operatorId: number;
  name: string;
  bundle: boolean;
  data: boolean;
  pin: boolean;
  denominationType: 'RANGE' | 'FIXED';
  localFixedAmounts: number[];
  localFixedAmountsDescriptions: Record<string, string>;
  logoUrls: string[];
}

interface UsdNgnConversionResponse {
  data: {
    from: string;
    to: string;
    amount: number;
    amountNGN: number;
    amountUSD: number;
    convertedAmount: number;
    rate: number;
    source: string;
  };
}

interface SwapAssetDataResponse {
  data: { maxSwapAmount: number; minSwapAmount: number; precisionDecimals: number };
}

type TransactionStatus = 'success' | 'pending' | 'failed';
type TransactionType =
  | 'payout'
  | 'deposit'
  | 'swap-assets'
  | 'external-send'
  | 'buy-asset'
  | 'sell-asset'
  | 'internal-receive'
  | 'internal-send'
  | 'airtime-payment'
  | 'bill-payment';

type BaseTransactionCategory =
  | 'sell'
  | 'buy'
  | 'transfer'
  | 'funding'
  | 'swap'
  | 'internal-receive'
  | 'bill';
interface BaseTransactionData {
  _id: string;
  userId: string;
  type: TransactionType;
  category: BaseTransactionCategory;
  status: TransactionStatus;
  txID: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

interface InternalReceive extends BaseTransactionData {
  amount: number;
  amountNGN: number;
  amountUSD: number;
  category: 'transfer';
  complianceStatus: string;
  currency: CoinType;
  internalAssetTransferFrom: string;
  isFlagged: boolean;
  rate: string;
  riskScore: number;
  status: 'success';
  transactionType: 'internal-receive';
  txID: string;
  type: 'internal-receive';
  updatedAt: string;
  userBalance: {
    before: {
      [key in CoinType]: number;
    };
    after: {
      [key in CoinType]: number;
    };
  };
  userId: string;
}

interface InternalSend extends BaseTransactionData {
  amount: number;
  amountNGN: number;
  amountUSD: number;
  category: 'transfer';
  complianceStatus: string;
  currency: CoinType;
  internalAssetTransferTo: string;
  isFlagged: boolean;
  rate: string;
  riskScore: number;
  status: 'success';
  transactionType: 'wallet';
  txID: string;
  type: 'internal-send';
  updatedAt: string;
  userBalance: {
    before: {
      [key in CoinType]: number;
    };
    after: {
      [key in CoinType]: number;
    };
  };
  userId: string;
}

interface SellAssetTransaction extends BaseTransactionData {
  category: 'sell';
  type: 'sell-asset';
  currency: CoinType;
  amount: number;
  amountUSD: number;
  amountNGN: number;
  rate: string;
  to: BankDetails;
}

interface BuyTransaction extends BaseTransactionData {
  category: 'buy';
  type: 'buy-asset';
  currency: CoinType;
  amount: number;
  amountUSD: number;
  amountNGN: number;
  rate: string;
  balanceAfterBuy: number;
}

interface ExternalSendTransaction extends BaseTransactionData {
  type: 'external-send';
  category: 'transfer';
  amount: number;
  amountUSD: number;
  amountNGN: number;
  currency: CoinType;
  network: AssetNetworkValue;
  receivingAddress: string;
  obiexReference: string;
  obiexTransactionId: string;
  gasFee: number;
  rate: string;
}

interface PayoutTransaction extends BaseTransactionData {
  type: 'payout';
  category: 'sell';
  amount: number;
  amountUSD: number;
  amountNGN: number;
  from: string;
  to: BankDetails;
  rate: string;
  assetCurrency: CoinType;
  currency: 'ngn';
}

interface SwapTransaction extends BaseTransactionData {
  type: 'swap-assets';
  category: 'swap';
  swapRate: number;
  swapSourceCurrency: CoinType;
  swapTargetCurrency: CoinType;
  swapSourceAmount: number;
  swapTargetAmount: number;
}

interface FundingDepositTransaction extends BaseTransactionData {
  type: 'deposit';
  category: 'funding';
  amount: number;
  amountUSD: number;
  amountNGN: number;
  toAddress: string;
  currency: CoinType;
}
interface SellDepositTransaction extends BaseTransactionData {
  type: 'deposit';
  category: 'sell';
  amountUSD: number;
  amountNGN: number;
  toAddress: string;
  rate: string;
  currency: CoinType;
  amount: number;
}

interface MobileTopUpTransaction extends BaseTransactionData {
  type: 'airtime-payment' | 'bill-payment';
  category: 'bill';
  amount: number;
  amountUSD: number;
  amountNGN: number;
  currency: CoinType;
}

type TransactionData =
  | BuyTransaction
  | SwapTransaction
  | PayoutTransaction
  | FundingDepositTransaction
  | SellDepositTransaction
  | ExternalSendTransaction
  | InternalReceive
  | SellAssetTransaction
  | InternalSend
  | MobileTopUpTransaction;

interface TransactionsResponse {
  data: {
    transactions: TransactionData[];
    total: number;
    nextPage: number;
    prevPage: number | null;
    transactionsCount: number;
  };
}

interface BankDetails {
  bankName: string;
  accountName: string;
  accountNumber: string;
  _id: string;
}

interface UserWallet {
  _id: string;
  userId: string;
  currency: Uppercase<CoinType>;
  network: Uppercase<AssetNetworkName>;
  address: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}
interface UserWalletAddressesResponse {
  data: UserWallet[];
}

interface GetWalletAddressResponse {
  message: string;
  data: {
    _id: string;
    userId: string;
    currency: string;
    network: string;
    address: string;
    createdAt: string;
    updatedAt: string;
    __v: number;
  };
}

interface AssetNetwork {
  name: AssetNetworkName;
  value: AssetNetworkValue;
}

interface InternalAssetTransferPayload {
  username: string;
  amount: number;
  currency: CoinType;
  pin: string;
  otp: string;
  transferNote: string;
}

interface ValidateUsernamePayload {
  username: string;
}
interface ValidateUsernameResponse {
  data: string;
}

/** Activities */

type NotificationType = 'transaction' | 'message' | 'update';

interface NotificationData {
  _id: string;
  userId: string;
  title: string;
  message: string;
  status: 'unread' | 'read';
  createdAt: string;
  updatedAt: string;
  __v: number;
}

interface GetUserNotificationsResponse {
  data: {
    notifications: NotificationData[];
    notificationsCount: number;
    nextPage: number;
    prevPage: number | null;
  };
}

type TransactionCategory = 'deposit' | 'withdrawal' | 'swap' | 'buy' | 'sell';
interface TransactionFilter {
  category?: TransactionCategory;
  asset?: CoinType;
  startDate?: string;
  endDate?: string;
  transactionType?: 'sell' | 'wallet';
}

/** Settings */
interface BankDetail {
  _id: string;
  account_number: string;
  bank_name: string;
  bank_code: string;
  account_name: string;
  beneficiary_id: string;
}

interface PreferredBank {
  bank_code: string;
  bank_name: string;
  account_name: string;
  account_number: string;
  isBusinessAccount: boolean;
}

interface UserStates {
  hasUpdatedProfile: boolean;
  hasUpdatedBankDetails: boolean;
  hasTraded: boolean;
  hasWallet: boolean;
}

interface UnreadNotification {
  _id: string;
  userId: string;
  title: string;
  message: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

interface UpdateProfilePayload {
  username: string;
  phoneNumber: string;
  dob: string;
  firstName: string;
  lastName: string;
}
interface UpdatePasswordPayload {
  oldPassword: string;
  newPassword: string;
}

interface ConfirmDeleteAccountPayload {
  token: string;
  reason: string;
}

interface UpdateTwoFaTypeResponse {
  data: {
    qrCodeUrl?: string;
    manualCode?: string;
  };
}
interface VerifyTwoFaPayload {
  token: string;
}

interface BankData {
  name: string;
  code: string;
}

interface GetBanksResponse {
  data: BankData[];
}

interface AddBankAccountPayload {
  account_number: number;
  account_name: string;
  bank_code: string;
  bank_name: string;
}
interface AddBusinessBankAccountPayload {
  rcNumber: string;
  companyType: string;
  companyName: string;
  bank_name: string;
  account_name: string;
  account_number: string;
  bank_code: string;
}

interface ValidatedAccount {
  accountNumber: sting;
  accountName: string;
  bankCode: string;
  bankName: string;
}
interface ValidateAccountNumberResponse {
  data: ValidatedAccount;
}

interface UserBank {
  _id: string;
  account_number: string;
  account_name: string;
  bank_code: string;
  bank_name: string;
  beneficiary_id: string;
  isBusinessAccount: boolean;
}

interface UserPreferredBank {
  bank_code: string;
  bank_name: string;
  account_name: string;
  account_number: string;
  beneficiary_id: string;
  isBusinessAccount: boolean;
}

interface UserBanksData {
  userBanks: UserBank[];
  userPreferredBank?: UserPreferredBank;
}

interface GetUserBanksResponse {
  message: string;
  data: UserBanksData;
}
interface GetUserBankResponse {
  message: string;
  data: UserBank;
}

type Currency = 'NGN' | 'USD';

interface UpdatePreferencesPayload {
  currency: Currency;
  theme: UserTheme;
  notification: {
    inAppMessages: boolean;
    tradeNotification: boolean;
    emailTransaction: boolean;
  };
}

/** Analytics */

interface TrackEventData {
  value: number;
  currency: string;
}
interface TrackEventPayload {
  event: string;
  eventData: TrackEventData;
  userId: string;
}
