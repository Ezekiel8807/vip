import {
  DEFAULT_COIN_DECIMAL_PRECISION,
  FIAT_DECIMAL_PRECISION,
} from '@/constants/defaultDecimalPrecision';
import { SelectedCurrency } from '../types';

type DynamicCurrency = SelectedCurrency | CoinType;

type AmountLimit = {
  minNgn: number;
  maxNgn: number;
  minUsd: number;
  maxUsd: number;
};

interface BuyData {
  minBuyAmount: number;
  maxBuyAmount: number;
  precisionDecimals: number;
}

export const getBuyLimit = (
  amountLimit: AmountLimit,
  selectedCurrency: DynamicCurrency,
  selectedCoinSymbol?: string,
  buyData?: BuyData
) => {
  // FIX: Use case-insensitive comparison
  const isCoinSelected =
    selectedCoinSymbol &&
    selectedCurrency.toString().toUpperCase() === selectedCoinSymbol.toUpperCase();

  // If coin is selected, display coin limits
  if (isCoinSelected && buyData) {
    const minCoin = buyData.minBuyAmount;
    const maxCoin = buyData.maxBuyAmount;
    const precision = buyData.precisionDecimals;
    // Use the selectedCurrency (e.g., 'BTC') as the symbol
    const symbol = selectedCurrency.toString();

    if (isCoinSelected) {
      return `${minCoin.toFixed(precision)} - ${maxCoin.toFixed(precision)} ${symbol}`;
    }

    return `${symbol}${minCoin.toFixed(precision)} - ${symbol}${maxCoin.toFixed(precision)}`;
  }

  if (selectedCurrency === SelectedCurrency.NGN) {
    return `₦${amountLimit.minNgn.toLocaleString(undefined, { minimumFractionDigits: FIAT_DECIMAL_PRECISION })} - ₦${amountLimit.maxNgn.toLocaleString(undefined, { minimumFractionDigits: FIAT_DECIMAL_PRECISION })}`;
  }

  // USD
  return `$${amountLimit.minUsd.toLocaleString(undefined, { minimumFractionDigits: FIAT_DECIMAL_PRECISION })} - $${amountLimit.maxUsd.toLocaleString(undefined, { minimumFractionDigits: FIAT_DECIMAL_PRECISION })}`;
};

// Helper to format the message for the MIN and MAX limits
export const getBuyLimitMessage = (
  amountLimit: AmountLimit,
  amountError: string,
  isLimitError: boolean,
  selectedCurrency: SelectedCurrency | string,
  selectedCoinSymbol?: string,
  buyData?: BuyData
) => {
  if (!amountError || !isLimitError) return '';

  const isMin = amountError.includes('Minimum');
  // FIX: Use case-insensitive comparison
  const isCoinSelected =
    selectedCoinSymbol &&
    selectedCurrency.toString().toUpperCase() === selectedCoinSymbol.toUpperCase();

  let currencySymbol: string;
  let displayValue: string;
  let decimalPrecision: number;

  if (isCoinSelected && buyData) {
    // Use the selectedCurrency (e.g., 'BTC') as the symbol
    currencySymbol = selectedCurrency.toString();
    decimalPrecision = buyData.precisionDecimals || DEFAULT_COIN_DECIMAL_PRECISION;
    const limit = isMin ? buyData.minBuyAmount : buyData.maxBuyAmount;
    displayValue = limit.toFixed(decimalPrecision);
  } else if (selectedCurrency === SelectedCurrency.NGN) {
    currencySymbol = '₦';
    displayValue = isMin
      ? amountLimit.minNgn.toLocaleString(undefined, {
          minimumFractionDigits: FIAT_DECIMAL_PRECISION,
        })
      : amountLimit.maxNgn.toLocaleString(undefined, {
          minimumFractionDigits: FIAT_DECIMAL_PRECISION,
        });
  } else {
    currencySymbol = '$';
    displayValue = isMin
      ? amountLimit.minUsd.toLocaleString(undefined, {
          minimumFractionDigits: FIAT_DECIMAL_PRECISION,
        })
      : amountLimit.maxUsd.toLocaleString(undefined, {
          minimumFractionDigits: FIAT_DECIMAL_PRECISION,
        });
  }

  const errorMessagePrefix = `${isMin ? 'Minimum' : 'Maximum'} amount is`;

  if (isCoinSelected) {
    return `${errorMessagePrefix} ${displayValue} ${currencySymbol}`;
  }

  return `${errorMessagePrefix} ${currencySymbol}${displayValue}`;
};
