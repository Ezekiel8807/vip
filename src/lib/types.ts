export enum SelectedCurrency {
  NGN = 'NGN',
  USD = 'USD',
  USDT = 'USDT',
}

export type LocalTopUpDetails = {
  network: string;
  currency: string;
  amount: number;
  type: string;
  phone: string;
  variation_code?: string;
};
export type GlobalTopUpDetails = {
  currency: string;
  amount: number;
  phoneNumber: string;
  operatorId?: string;
  countryCode?: string;
};

export enum MobileTopUpType {
  Local = 'localTopUp',
  Global = 'globalTopUp',
}

export enum Step {
  SelectType = 'Select Top-up Type',
  Local = 'Local',
  Global = 'Global',
  LocalTopUpDetails = 'Top Up Details',
  GlobalTopUpDetails = 'Global Top Up Details',
}
