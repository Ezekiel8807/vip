export const API_ENDPOINTS = {
  // Auth
  signUp: '/auth/signup',
  sendOtp: '/auth/sendotp',
  sendTransactionOtp: '/auth/send-transaction-otp',
  login: 'auth/login',
  verifyOtp: 'auth/verifyotp',
  completeProfile: '/auth/complete-profile',
  verifyLoginTwoFa: 'auth/verify-login-2fa',
  forgotPassword: 'auth/reset-password',
  resetPassword: ({ id, token }: { id: string; token: string }) =>
    `auth/update-password/${id}/${token}`,

  // Dashboard
  getUser: 'user',
  getTransactions: '/user/transactions',
  getWalletAddresses: (type: 'sell' | 'deposit' = 'sell') => `/user/wallet-addresses?type=${type}`,
  getRates: '/util/get-rates',
  getAssetData: (coin: string, transactionType: string) =>
    `/user/transactions/asset-data/${coin}/${transactionType}`,
  getSwapAssetData: (fromAsset: CoinType, toAsset: CoinType) =>
    `/user/transactions/asset-data/${fromAsset}/swap?fromAsset=${fromAsset}&toAsset=${toAsset}`,
  nairaDeposit: 'user/transactions/naira-deposit',
  internalAssetTransfer: 'user/transactions/internal-asset-transfer',
  getWalletsBalance: 'user/wallets-balance',
  externalWalletWithdrawal: 'user/transactions/external-wallet-withdrawal',
  sellAsset: 'user/transactions/sell-asset',
  buyAsset: 'user/transactions/buy-asset',
  confirmTransaction: 'user/transactions/confirm',
  getSwappableCoins: (coin: string) => `user/transactions/swappable-coins/${coin}`,
  createSwapQuote: 'user/transactions/swap-create-quote',
  acceptSwapQuote: 'user/transactions/swap-accept-quote',
  getWalletAddress: (id: string) => `/user/wallet-addresses/${id}`,
  getTopUPDataVariation: (network: string) => `/vtpass/data/variations?network=${network}`,
  autoDetectNetworkProvider: (phoneNumber: string, countryCode: string) =>
    `/reloadly/operators/auto-detect/${phoneNumber}/countries/${countryCode}`,
  getNetworkOperators: (countryCode: string) => `reloadly/operators/countries/${countryCode}`,
  buyLocalMobileTopUp: '/user/transactions/buy-bill',
  buyGlobalMobileTopUp: '/user/transactions/reloadly/topup',

  // Settings
  getBanks: '/util/get-banks',
  getUserBanks: '/user/bank/get-user-banks',
  getUserBank: (id: string) => `/user/bank/get-user-banks/${id}`,
  selectPreferredBanks: (id: string) => `/user/bank/select-preferred-bank/${id}`,
  addBankDetails: '/user/bank/add-bank-details',
  addBusinessBankAccount: '/user/bank/setup-business-account',
  deleteBankAccount: (id: string) => `/user/bank/remove-bank-details/${id}`,
  validateAccountNumber: '/util/validate-account-number',
  kycLevel2Verification: '/user/kyc-level2-verification',
  kycLevel3Verification: '/user/kyc-level3-verification',
  updateProfile: '/user/update-profile',
  userNotificattions: 'user/notifications',
  markNotificationRead: 'user/mark-notifications-read',
  updatePassword: 'user/update-password',
  deleteAccount: 'user/delete-account',
  confirmDeleteAccount: 'user/confirm-delete-account',
  updateTwoFaType: (type: TwoFaType) => `user/update-2fa/${type}`,
  verifyEmailTwoFa: 'user/verify-email-2fa',
  enableGoogleTwoFa: 'user/enable-google-2fa',
  updatePreferences: 'user/update-preferences',
  createPin: '/auth/transaction-pin',
  exportTransactions: 'user/transactions/export',
  generateStatement: 'user/transactions/statement',

  // Utils
  fileUpload: '/util/file-upload',
  getAssetCurrencies: '/util/assets-currencies',
  validateUsername: '/util/validate-username',

  // Analytics
  analytics: {
    track: '/analytics/track',
  },
};
