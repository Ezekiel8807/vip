'use client';

/* eslint-disable react/jsx-props-no-spreading */

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  DEFAULT_COIN_DECIMAL_PRECISION,
  FIAT_DECIMAL_PRECISION,
} from '@/constants/defaultDecimalPrecision';
import useGetAssetList from '@/hooks/useGetAssetsList';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { getBuyLimit, getBuyLimitMessage } from '@/lib/helpers/getBuyLimit';
import { truncateToDecimals } from '@/lib/helpers/truncateToDecimals';
import { SelectedCurrency } from '@/lib/types';
import { cn } from '@/lib/utils';
import { BuyValues, validation } from '@/lib/validation';
import { useUser } from '@/providers/UserProvider';
import { zodResolver } from '@hookform/resolvers/zod';
import { CircleAlert } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { ControllerRenderProps, useForm } from 'react-hook-form';
import { useConfirmTransactionMutation, useGetAssetDataQuery } from '../hooks/queries';
import WalletsDropdown from './WalletsDropdown';

const QUICK_SELECT_PERCENTAGE = [25, 50, 75, 100];

type DynamicCurrency = SelectedCurrency | CoinType;

interface BuyAmountProps {
  type: 'sell' | 'deposit';
  defaultAssetValue: CoinType | null;
  onConfirm: (
    transactionDetails: ConfirmTransactionData & {
      // network: AssetNetworkValue;
      coin: CoinType;
    }
  ) => void;
  onClose: () => void;
}

const LimitErrorMessage = ({ message }: { message: string }) => (
  <div className="my-[30px] flex items-center rounded-md border border-[#F2B8B5] bg-[#FCEEEE] p-3 text-sm font-normal text-[#080808] dark:border-red-500 dark:bg-[#171717] dark:text-white">
    <span className="mr-2 align-middle text-xl leading-none">
      <span role="img" aria-label="warning">
        <CircleAlert className="size-4 text-red-500" />
      </span>
    </span>
    {message}
  </div>
);

export default function BuyAmount({ type, defaultAssetValue, onConfirm, onClose }: BuyAmountProps) {
  const [selectedWallet, setSelectedWallet] = useState<CoinType | undefined>(
    defaultAssetValue ?? undefined
  );
  // const [selectedNetwork, setSelectedNetwork] = useState<AssetNetworkValue>();
  const [selectedCurrency, setSelectedCurrency] = useState<DynamicCurrency>(SelectedCurrency.USD);
  const [activePercentage, setActivePercentage] = useState<number | null>(null);

  const { user } = useUser();

  // const {
  //   data: buyDataResponse,
  //   isLoading: isBuyDataLoading,
  //   error: buyDataError,
  // } = useGetBuyDataQuery(selectedWallet ?? '');
  const {
    data: buyAssetData,
    isLoading: isBuyAssetDataLoading,
    error: buyAssetDataError,
  } = useGetAssetDataQuery(selectedWallet as CoinType, 'buy');
  const { assetsList, isAssetsListLoading, error } = useGetAssetList(type);
  const { getApiError, alertApiError } = useHandleApiError();
  const { mutate: confirmTransaction, isPending: isConfirmTransactionPending } =
    useConfirmTransactionMutation();

  // const ngnBalance = useMemo(() => {
  //   return user?.user.wallet.find((w) => w.currency === 'ngn')?.amount || 0;
  // }, [user?.user.wallet]);
  const ngnBalance = user?.user.wallet.find((wallet) => wallet.currency === 'ngn')?.amount || 0;
  // const ngnBalance = 5000000;

  // Derive values from fetched data so I don't repeat "buyDataResponse.data." everywhere
  const buyData = buyAssetData?.data;
  const assetToUsdRate = buyData?.assetusdRate;
  const ngnToUsdRate = buyData?.usdngnRate;

  // Calculate NGN and USD Limits based on the fetched COIN limits
  const amountLimit = useMemo(() => {
    if (!buyData || !ngnToUsdRate || !assetToUsdRate) {
      return { minNgn: 0, maxNgn: 0, minUsd: 0, maxUsd: 0 };
    }

    const ngnToAssetRate = assetToUsdRate * ngnToUsdRate;

    const minNgn = buyData.minBuyAmount * ngnToAssetRate;
    const maxNgn = buyData.maxBuyAmount * ngnToAssetRate;

    const minUsd = buyData.minBuyAmount * assetToUsdRate;
    const maxUsd = buyData.maxBuyAmount * assetToUsdRate;

    return { minNgn, maxNgn, minUsd, maxUsd };
  }, [buyData, ngnToUsdRate, assetToUsdRate]);

  // List of currency options for the select dropdown
  const currencyOptions = [
    SelectedCurrency.USD,
    SelectedCurrency.NGN,
    ...(selectedWallet ? [selectedWallet.toUpperCase()] : []),
  ];

  const form = useForm<BuyValues>({
    resolver: zodResolver(
      validation.buy({
        balance: ngnBalance,
        ngnToUsdRate,
        assetToUsdRate,
        selectedCurrency,
        minUsd: amountLimit.minUsd,
        maxUsd: amountLimit.maxUsd,
        selectedCoinSymbol: selectedWallet,
        minCoin: buyData?.minBuyAmount,
        maxCoin: buyData?.maxBuyAmount,
        decimalPrecision: buyData?.precisionDecimals,
      })
    ),
    defaultValues: {
      amount: '',
    },
    mode: 'onChange',
  });

  const amount = form.watch('amount');

  // Revalidate when currency, amount or buy data changes
  useEffect(() => {
    if (amount) {
      form.trigger('amount');
    }
    form.clearErrors('amount');
  }, [selectedCurrency, buyData, form, amount]);

  // Clear everything when wallet/coin changes, so user enter input again
  useEffect(() => {
    form.reset({ amount: '' });
    form.clearErrors('amount');
    setSelectedCurrency(SelectedCurrency.USD);
    setActivePercentage(null);
  }, [selectedWallet, form]);

  const calculateAndSetInputAmount = (percentage: number, currency: DynamicCurrency) => {
    if (!selectedWallet || !ngnToUsdRate || !assetToUsdRate) return;

    const percentageDecimal = percentage / 100;

    const ngnAmountToSpend = ngnBalance * percentageDecimal;
    const ngnToAssetRate = assetToUsdRate * ngnToUsdRate;

    let finalAmount: number;
    let decimalPrecision: number;

    if (currency === SelectedCurrency.NGN) {
      finalAmount = ngnAmountToSpend;
      decimalPrecision = FIAT_DECIMAL_PRECISION;
    } else if (currency === SelectedCurrency.USD) {
      finalAmount = ngnAmountToSpend / ngnToUsdRate;
      decimalPrecision = FIAT_DECIMAL_PRECISION;
    } else if (currency === selectedWallet.toUpperCase()) {
      finalAmount = ngnAmountToSpend / ngnToAssetRate;
      decimalPrecision = buyData?.precisionDecimals || DEFAULT_COIN_DECIMAL_PRECISION;
    } else {
      return;
    }

    finalAmount = Number(truncateToDecimals(finalAmount, decimalPrecision));

    form.setValue('amount', finalAmount.toFixed(decimalPrecision), { shouldValidate: false });
  };

  // Quick select button handler
  const handleQuickSelect = (percentage: number) => {
    if (percentage === activePercentage) {
      form.setValue('amount', '', { shouldValidate: false });
      setActivePercentage(null);
    } else {
      calculateAndSetInputAmount(percentage, selectedCurrency);
      setActivePercentage(percentage);
    }
  };

  // handler for currency change
  const handleCurrencyChange = (value: DynamicCurrency) => {
    setSelectedCurrency(value);

    if (activePercentage !== null) {
      calculateAndSetInputAmount(activePercentage, value);
    } else {
      setActivePercentage(null);
    }
  };

  // "Equivalent values" calculation (This logic is correct as per your handwritten notes)
  const equivalentAmounts = useMemo(() => {
    if (
      !amount ||
      Number.isNaN(Number(amount)) ||
      Number(amount) <= 0 ||
      !assetToUsdRate ||
      !ngnToUsdRate ||
      !selectedWallet
    ) {
      return { coinAmount: 0, ngnAmount: 0, usdAmount: 0 };
    }

    let usdEquivalent: number;
    let ngnEquivalent: number;
    let coinEquivalent: number;

    const ngnToAssetRate = assetToUsdRate * ngnToUsdRate;

    const inputAmount = Number(amount);

    if (selectedCurrency === SelectedCurrency.NGN) {
      ngnEquivalent = inputAmount;

      usdEquivalent = ngnEquivalent / ngnToUsdRate;
      coinEquivalent = ngnEquivalent / ngnToAssetRate;
    } else if (
      selectedCurrency === SelectedCurrency.USD ||
      selectedCurrency === SelectedCurrency.USDT
    ) {
      usdEquivalent = inputAmount;

      ngnEquivalent = usdEquivalent * ngnToUsdRate;
      coinEquivalent = usdEquivalent / assetToUsdRate;
    } else if (selectedCurrency === selectedWallet.toUpperCase()) {
      coinEquivalent = inputAmount;

      usdEquivalent = coinEquivalent * assetToUsdRate;
      ngnEquivalent = usdEquivalent * ngnToUsdRate;
    } else {
      return { coinAmount: 0, ngnAmount: 0, usdAmount: 0 };
    }

    return { coinAmount: coinEquivalent, ngnAmount: ngnEquivalent, usdAmount: usdEquivalent };
  }, [amount, selectedCurrency, assetToUsdRate, ngnToUsdRate, selectedWallet]);

  const { coinAmount, usdAmount, ngnAmount } = equivalentAmounts;

  // Determine which equivalent values to display
  const equivalentDisplayData = useMemo(() => {
    if (!selectedWallet) return [];

    const coinSymbol = selectedWallet.toUpperCase();
    const decimalPrecision = buyData?.precisionDecimals || DEFAULT_COIN_DECIMAL_PRECISION;

    const isUSDTAsset = coinSymbol === SelectedCurrency.USDT;

    // Formatting helper
    const formatValue = (value: number, isCoin: boolean) => {
      if (value <= 0) return '0.00';

      if (isCoin) {
        const decimals = value < 1 ? DEFAULT_COIN_DECIMAL_PRECISION : decimalPrecision;
        return truncateToDecimals(value, decimals);
      }

      return value.toLocaleString(undefined, {
        minimumFractionDigits: FIAT_DECIMAL_PRECISION,
        maximumFractionDigits: FIAT_DECIMAL_PRECISION,
      });
    };

    const coinData = {
      value: formatValue(coinAmount, true),
      currency: coinSymbol,
    };
    const usdData = {
      value: formatValue(usdAmount, false),
      currency: SelectedCurrency.USD,
    };
    const ngnData = {
      value: formatValue(ngnAmount, false),
      currency: SelectedCurrency.NGN,
    };

    if (selectedCurrency === SelectedCurrency.NGN) {
      return [coinData, usdData];
    }
    if (selectedCurrency === SelectedCurrency.USD) {
      return [coinData, ngnData];
    }

    // If asset is USDT and selected currency is also USDT, the equivalent *coin* is still USDT, but the *other* displayed value should be USD/NGN, and since USDT is $1, the value is just USD.
    if (selectedCurrency === coinSymbol && isUSDTAsset) {
      return [usdData, ngnData];
    }

    if (selectedCurrency === coinSymbol) {
      return [usdData, ngnData];
    }
    return [];
  }, [selectedCurrency, coinAmount, usdAmount, ngnAmount, selectedWallet, buyData]);

  // onSubmit handler
  const onSubmit = form.handleSubmit((data) => {
    if (!selectedWallet || !data.amount) return;
    if (!buyData || !ngnToUsdRate || !assetToUsdRate) return;

    const inputAmount = Number(data.amount);
    let finalAmountForBackend: number;
    const ngnToAssetRate = assetToUsdRate * ngnToUsdRate;

    if (selectedCurrency === SelectedCurrency.NGN) {
      finalAmountForBackend = inputAmount / ngnToAssetRate;
    } else if (selectedCurrency === SelectedCurrency.USD) {
      finalAmountForBackend = inputAmount / assetToUsdRate;
    } else {
      finalAmountForBackend = inputAmount;
    }

    const decimalPrecision = buyData.precisionDecimals || DEFAULT_COIN_DECIMAL_PRECISION;
    finalAmountForBackend = Number(truncateToDecimals(finalAmountForBackend, decimalPrecision));

    confirmTransaction(
      {
        amount: finalAmountForBackend,
        currency: selectedWallet,
        // network: selectedNetwork,
        type: 'buy',
      },
      {
        onSuccess: (response) => {
          onConfirm({
            // network: selectedNetwork,
            ...response.data,
            coin: selectedWallet,
          });
        },
        onError: alertApiError,
      }
    );
  });

  if (isAssetsListLoading)
    return (
      <div className="grid h-full place-content-center py-10 text-center text-sm text-grey-3">
        Fetching wallet address...
      </div>
    );

  if (!assetsList || buyAssetDataError)
    return (
      <div className="grid h-full place-content-center py-10 text-center text-sm text-grey-3">
        {getApiError(error) || 'Error fetching wallet address'}
        {getApiError(buyAssetDataError) || 'Error fetching limits'}
      </div>
    );

  const amountError = form.formState.errors.amount?.message;
  // Check if the error message is a limit error.
  const isLimitError =
    amountError?.includes('Minimum amount') || amountError?.includes('Maximum amount');

  // onChange logic to handle decimal precision in the amount input field
  const handleOnChangeInput = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: ControllerRenderProps<BuyValues, 'amount'>
  ) => {
    let { value } = e.target;
    const oldValue = field.value;

    const coinSymbol = selectedWallet?.toUpperCase();
    const isCoinSelected = selectedCurrency === coinSymbol;

    const decimalPrecision = isCoinSelected
      ? buyData?.precisionDecimals || DEFAULT_COIN_DECIMAL_PRECISION
      : FIAT_DECIMAL_PRECISION;

    if (value === '') {
      field.onChange('');
      if (activePercentage !== null) {
        setActivePercentage(null);
      }
      return;
    }

    value = value.replace(/[^0-9.]/g, '');

    const parts = value.split('.');
    if (parts.length > 2) {
      return;
    }

    if (parts.length === 2) {
      if (parts[1].length > decimalPrecision) {
        value = `${parts[0]}.${parts[1].substring(0, decimalPrecision)}`;
      }
    }

    field.onChange(value);

    if (activePercentage !== null && value !== oldValue) {
      setActivePercentage(null);
    }
  };

  return (
    <Form {...form}>
      <form id="buy-form" onSubmit={onSubmit} className="space-y-2.5">
        <p className="text-sm text-black dark:text-white">Select coin</p>

        <div className="relative">
          <p className="absolute right-4 top-5 z-10 mx-auto w-fit px-1 py-0.5 text-xs font-bold text-support-alte">
            {isBuyAssetDataLoading && 'Fetching rate...'}
            {ngnToUsdRate && ` Buy at ₦${ngnToUsdRate?.toLocaleString()}/$`}
          </p>
          <WalletsDropdown
            selectedWallet={selectedWallet}
            onChange={(wallet) => setSelectedWallet(wallet)}
            assetsList={assetsList}
          />
        </div>

        <div>
          {/* Amount section */}
          <FormField
            control={form.control}
            name="amount"
            render={({ field }) => (
              <FormItem className="relative">
                <FormLabel>Amount</FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    inputMode="decimal"
                    placeholder={`Enter amount in ${selectedCurrency}`}
                    value={field.value}
                    onBlur={field.onBlur}
                    name={field.name}
                    ref={field.ref}
                    onChange={(e) => handleOnChangeInput(e, field)}
                  />
                </FormControl>

                <Select value={selectedCurrency} onValueChange={handleCurrencyChange}>
                  <SelectTrigger className="absolute right-2 top-[34px] h-6 w-fit rounded-md bg-[#F4F4F4] px-2 text-xs font-bold hover:bg-gray-50 focus:ring-0 dark:bg-[#171717] dark:text-white/90 dark:hover:bg-[#171717]/50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent isNarrow>
                    {currencyOptions.map((currency) => (
                      <SelectItem key={currency} isNarrow value={currency}>
                        {currency}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {
                  <div className="flex items-center justify-between text-xs max-sm:flex-col max-sm:items-start">
                    <p className="mt-2 dark:text-white/90">
                      Balance: NGN{' '}
                      {/* {ngnBalance.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                      })} */}
                      {user?.user.wallet
                        .find((w) => w.currency === 'ngn')
                        ?.amount.toLocaleString(undefined, {
                          minimumFractionDigits: FIAT_DECIMAL_PRECISION,
                        })}
                    </p>
                    {/* The Limits text is hardcoded based on the image */}
                    <div className="text-xs text-[#EB4335] dark:text-[#ED5A4C]">
                      {amountError && !isLimitError ? (
                        <FormMessage isAmountInputField />
                      ) : (
                        <div className="mt-2">
                          {isBuyAssetDataLoading ? (
                            <p>Loading limit...</p>
                          ) : (
                            <div className="flex items-center gap-3">
                              Limits
                              <span>
                                {getBuyLimit(
                                  amountLimit,
                                  selectedCurrency,
                                  selectedWallet,
                                  buyData
                                )}
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                }
              </FormItem>
            )}
          />
          {/* <p className="mt-2.5 text-xs">
            Naira wallet balance: NGN{' '}
            {user?.user.wallet
              .find((w) => w.currency === 'ngn')
              ?.amount.toLocaleString(undefined, {
                minimumFractionDigits: 2,
              })}
          </p> */}

          {/* Quick Select Buttons */}
          <div className="mt-[30px]">
            <p className="mb-2 text-sm font-medium">Quick Select</p>
            <div className="flex space-x-2">
              {QUICK_SELECT_PERCENTAGE.map((percentage) => (
                <Button
                  key={percentage}
                  type="button"
                  variant="white"
                  onClick={() => handleQuickSelect(percentage)}
                  className={cn(
                    'flex-1 rounded-md border border-[#C2C4CF] px-4 py-2 text-sm font-medium',
                    percentage === activePercentage
                      ? 'border-primary-blue bg-primary-blue text-white dark:border-white'
                      : 'text-[#C2C4CF] hover:bg-off-white hover:text-black/50 dark:bg-transparent dark:hover:bg-gray-900/10 dark:hover:text-white/50'
                  )}
                >
                  {percentage}%
                </Button>
              ))}
            </div>
          </div>

          {isLimitError && amountError && (
            <LimitErrorMessage
              message={getBuyLimitMessage(
                amountLimit,
                amountError,
                isLimitError,
                selectedCurrency,
                selectedWallet,
                buyData
              )}
            />
          )}

          <div className="mt-5 flex items-center justify-between rounded-md border p-4">
            <p className="mb-2 text-sm font-medium text-grey-3 dark:text-white/50">
              Equivalent value
            </p>
            <div className="flex flex-col text-sm font-medium dark:text-white/80">
              {equivalentDisplayData.map((data, index) => (
                <p key={data.currency} className={cn({ 'ml-auto': index === 1 })}>
                  {data.value} {data.currency}
                </p>
              ))}
            </div>
          </div>
        </div>
      </form>
      <div className="mt-20 flex justify-end gap-2 max-sm:flex-col max-sm:items-center max-sm:justify-center">
        <Button
          disabled={isConfirmTransactionPending}
          onClick={onClose}
          type="button"
          variant="off-white"
          className="w-[10rem] dark:bg-[#171717] dark:text-white/70 dark:hover:bg-[#171717]/80 max-sm:w-full"
        >
          Cancel
        </Button>

        <Button
          disabled={!form.formState.isValid || !amount}
          isLoading={isConfirmTransactionPending}
          type="submit"
          className="w-full dark:text-white/70 sm:w-[10rem]"
          form="buy-form"
        >
          Continue
        </Button>
      </div>
    </Form>
  );
}
