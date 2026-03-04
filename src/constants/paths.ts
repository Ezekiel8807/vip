export const PATHS = {
  // Auth
  createAccount: '/create-account',
  createAccountWithReferral: (referralCode: string = '') =>
    `https://app.bpayex.com/join/${referralCode}`,
  joinBonuspay: (referralCode: string = '') => `/join/${referralCode}`,
  completeProfile: '/complete-profile',
  VERIFY_EMAIL: '/verify-email',
  login: '/login',
  forgotPassword: '/forgot-password',
  resetPassword: '/reset-password',
  ADD_BANK: '/add-bank',
  BVN_VERIFICATION: '/bvn-verification',
  LETS_GET_YOU_VERIFIED: '/lets-get-you-verified',
  emailTwoFa: (email: string) => `/email-two-fa?email=${email}`,
  googleAuthenticatorTwoFa: (email: string) => `/google-authenticator?email=${email}`,

  // Dashboard
  dashboard: '/dashboard',
  walletDetails: {
    index: (assetName: string) => `/dashboard/wallet/${assetName}`,
    transactionHistory: (assetName: string) => `/dashboard/wallet/${assetName}/transaction-history`,
  },
  transactionHistory: '/dashboard/transaction-history',
  SELL: '/sell',
  activities: '/activities',
  messages: '/activities/messages',
  updates: '/activities/updates',
  ACCOUNT: '/account',
  SETTINGS: '/settings',

  bonuses: { index: '/bonuses', view: '/bonuses/view', leaderboard: '/bonuses/leadership' },


  // vips routes
  vip: '/vip',
  vipTerms: '/vip/terms',
  vipEnrollment: '/vip/enroll',
  vipDashboard: '/vip/dashboard',
  vipProvisionSetup: '/vip/setup-provision',


  // Settings
  banksDetails: '/settings/bank-details',
  addPersonalBankAccount: '/settings/bank-details/add-account',
  addBusinessBankAccount: '/settings/bank-details/business/add-account',
  editPersonalBankDetails: (id: string) => `/settings/bank-details/${id}`,
  businessBankDetails: '/settings/bank-details/business',
  preferences: '/settings/preferences',
  security: '/settings/security',
  changePassword: '/settings/security/change-password',
  changePin: '/settings/security/change-pin',
  twoFaAuthentication: '/settings/security/two-factor-authentication',
  deleteAccount: '/settings/security/delete-account',
  kycVerification: {
    index: '/settings/kyc-verification',
    bvn: '/settings/kyc-verification/bvn',
    documentUpload: '/settings/kyc-verification/level-2/document-upload',
    livenessCheck: '/settings/kyc-verification/level-2/liveness-check',
    addressInfo: '/settings/kyc-verification/level-2/address-info',
  },

  contactSupport: '/settings/support',
  rateBpayex: '/settings/rate-bpayex',
  aboutBpayex: '/settings/about-bpayex',
  editProfile: '/settings/edit-profile',

  // External
  website: 'https://www.bpayex.com',
  termsOfService: 'https://www.bpayex.com/terms',
  privacyPolicy: 'https://www.bpayex.com/privacy-policy',
  sendMessageOnWhatsApp: 'http://wa.me/+2349026391686',
  emailSupport: 'mailto:support@bpayex.com',
  callSupport: 'tel:+2349026391686',
  facebook: 'https://www.facebook.com/bonu8?mibextid=LQQJ4d',
  instagram: 'https://www.instagram.com/usebpayex?igsh=ZWRwYmtsZnVjcTl5',
  twitter: 'https://x.com/usebpayex?s=21&t=S4qIRyR-b588hKjxNqtXHg',
  bpayexBusiness: 'https://business.bpayex.com',
  downloadAppOnAppStore: 'https://apps.apple.com/app/bpayex/id6743429782',
  downloadAppOnGooglePlay: '/',
  downloadApk: 'https://bonuspay-s3.s3.eu-west-2.amazonaws.com/Bpayex.apk',
};
