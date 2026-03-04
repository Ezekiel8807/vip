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
import { SellValues, validation } from '@/lib/validation';
import { useUser } from '@/providers/UserProvider';
import { zodResolver } from '@hookform/resolvers/zod';
import { CircleAlert } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { ControllerRenderProps, useForm } from 'react-hook-form';
import {
  useConfirmTransactionMutation,
  useGetAssetDataQuery,
  useGetRatesQuery,
} from '../hooks/queries';
import SellFromBonusPayWalletSummary from './SellFromBonusPayWalletSummary';
import WalletsDropdown from './WalletsDropdown';

const QUICK_SELECT_PERCENTAGE = [25, 50, 75, 100];

type DynamicCurrency = SelectedCurrency | CoinType;

interface SellFromBonusPayWalletProps {
  defaultAssetValue: CoinType;
  onClose: () => void;
  onConfirm: () => void;
  setInternalSellAmount: (amount: string) => void;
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

export default function SellFromBonusPayWallet({
  defaultAssetValue,
  onClose,
  onConfirm,
  setInternalSellAmount,
}: SellFromBonusPayWalletProps) {
  const [showSummaryModal, setShowSummaryModal] = useState<boolean>(false);
  const [transactionData, setTransactionData] = useState<ConfirmTransactionData | null>(null);
  const [selectedWallet, setSelectedWallet] = useState<CoinType | undefined>(
    defaultAssetValue ?? undefined
  );
  const [selectedCurrency, setSelectedCurrency] = useState<DynamicCurrency>(SelectedCurrency.USD);
  const [activePercentage, setActivePercentage] = useState<number | null>(null);

  const { data: sellAssetData, isLoading: isSellAssetDataLoading } = useGetAssetDataQuery(
    selectedWallet as CoinType,
    'sell'
  );
  const { assetsList } = useGetAssetList('sell');
  const { data: rates, isFetching: isRatesFetching, error: ratesError } = useGetRatesQuery();
  const { user } = useUser();
  const { getApiError, alertApiError } = useHandleApiError();

  const assetBalance =
    user?.user.wallet.find((wallet) => wallet.currency === selectedWallet)?.amount || 0;

  // Derived values
  const sellData = sellAssetData?.data;
  const ngnToUsdRate = sellAssetData?.data.usdngnRate || 0;
  const assetToUsdRate = sellData?.assetusdRate || 0;
  const assetToNgnRate = assetToUsdRate * ngnToUsdRate;

  const amountLimit = useMemo(() => {
    if (!ngnToUsdRate || !assetToUsdRate) {
      // Return defaults when data is loading or missing
      return { minNgn: 0, maxNgn: 0, minUsd: 0, maxUsd: 0 };
    }

    const ngnToAssetRate = assetToUsdRate * ngnToUsdRate;

    // NGN Limits: Amount of NGN required to buy min/max coin amount
    const minNgn = (sellData?.minSellAmount ?? 0) * ngnToAssetRate;
    const maxNgn = (sellData?.maxSellAmount ?? 0) * ngnToAssetRate;

    // USD Limits: Amount of USD required to Sell min/max coin amount
    const minUsd = (sellData?.minSellAmount ?? 0) * assetToUsdRate;
    const maxUsd = (sellData?.maxSellAmount ?? 0) * assetToUsdRate;

    return { minNgn, maxNgn, minUsd, maxUsd };
  }, [sellData, ngnToUsdRate, assetToUsdRate]);

  const form = useForm<SellValues>({
    resolver: zodResolver(
      validation.sell({
        balance: assetBalance,
        ngnToUsdRate,
        assetToUsdRate,
        selectedCurrency,
        selectedCoinSymbol: selectedWallet,
        minCoin: sellData?.minSellAmount,
        maxCoin: sellData?.maxSellAmount,
        minUsd: amountLimit.minUsd,
        maxUsd: amountLimit.maxUsd,
        decimalPrecision: sellData?.precisionDecimals,
      })
    ),
    defaultValues: {
      amount: '',
    },
    mode: 'onChange',
  });

  const inputAmount = form.watch('amount');

  // Revalidate when currency or amount changes
  useEffect(() => {
    if (inputAmount) {
      form.trigger('amount');
    }
    form.clearErrors('amount');
  }, [selectedCurrency, form, inputAmount]);

  // Clear everything when wallet/coin changes
  useEffect(() => {
    form.reset({ amount: '' });
    form.clearErrors('amount');
    setSelectedCurrency(SelectedCurrency.USD);
    setActivePercentage(null);
  }, [selectedWallet, form]);

  // --- CORE LOGIC FUNCTIONS ---

  const calculateAndSetInputAmount = (percentage: number, currency: DynamicCurrency) => {
    if (!selectedWallet || !assetToUsdRate || !ngnToUsdRate || !assetToNgnRate) return;

    const percentageDecimal = percentage / 100;

    // ALWAYS calculate from the ASSET balance - this is the source of truth for selling
    const assetAmountToSell = assetBalance * percentageDecimal;

    let finalAmount: number;
    let finalDecimalPrecision: number;

    // Now convert the ASSET amount to the selected display currency
    if (currency === SelectedCurrency.NGN) {
      // Convert Coin to NGN
      finalAmount = assetAmountToSell * assetToNgnRate;
      finalDecimalPrecision = FIAT_DECIMAL_PRECISION;
    } else if (currency === SelectedCurrency.USD) {
      // Convert Coin to USD
      finalAmount = assetAmountToSell * assetToUsdRate;
      finalDecimalPrecision = FIAT_DECIMAL_PRECISION;
    } else if (currency === selectedWallet.toUpperCase()) {
      // Amount is already in Coin
      finalAmount = assetAmountToSell;
      finalDecimalPrecision = sellData?.precisionDecimals ?? DEFAULT_COIN_DECIMAL_PRECISION;
    } else {
      return;
    }

    // Round down to the appropriate precision
    finalAmount = Number(truncateToDecimals(finalAmount, finalDecimalPrecision));
    // Set the value in the form
    form.setValue('amount', finalAmount.toString(), { shouldValidate: false });
  };

  // --- NGN EQUIVALENT CALCULATION FOR "YOU WILL RECEIVE" ---
  const ngnAmount = useMemo(() => {
    if (
      !inputAmount ||
      Number.isNaN(Number(inputAmount)) ||
      Number(inputAmount) <= 0 ||
      !assetToUsdRate ||
      !assetToNgnRate ||
      !ngnToUsdRate
    ) {
      return 0;
    }

    const amount = Number(inputAmount);
    let ngnEquivalent: number;

    if (selectedCurrency === SelectedCurrency.NGN) {
      // Input is NGN
      ngnEquivalent = amount;
    } else if (selectedCurrency === SelectedCurrency.USD) {
      // Input is USD -> NGN
      ngnEquivalent = amount * ngnToUsdRate;
    } else if (selectedCurrency === selectedWallet?.toUpperCase()) {
      // Input is Coin -> NGN
      ngnEquivalent = amount * assetToNgnRate;
    } else {
      return 0;
    }

    // Round the NGN amount to fiat precision (2 decimal places)
    return Number(truncateToDecimals(ngnEquivalent, FIAT_DECIMAL_PRECISION));
  }, [inputAmount, selectedCurrency, ngnToUsdRate, assetToNgnRate, selectedWallet, assetToUsdRate]);
  const handleOnChangeInput = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: ControllerRenderProps<SellValues, 'amount'>
  ) => {
    let { value } = e.target;
    const oldValue = field.value;

    const coinSymbol = selectedWallet?.toUpperCase();
    const isCoinSelected = selectedCurrency === coinSymbol;

    // Use fiat precision (2) or coin precision (dynamic)
    const currentDecimalPrecision = isCoinSelected
      ? sellData?.precisionDecimals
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
      if (currentDecimalPrecision && parts[1].length > currentDecimalPrecision) {
        value = `${parts[0]}.${parts[1].substring(0, currentDecimalPrecision)}`;
      }
    }

    field.onChange(value);

    if (activePercentage !== null && value !== oldValue) {
      setActivePercentage(null);
    }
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
    } else if (inputAmount) {
      setActivePercentage(null);
    }
  };

  const { mutate: confirmTransaction, isPending: isConfirmingTransaction } =
    useConfirmTransactionMutation();

  const onSubmit = form.handleSubmit((data) => {
    if (!selectedWallet || !data.amount || !assetToUsdRate || !assetToNgnRate) return;

    const inputAmountValue = Number(data.amount);
    // The backend is expecting the final amount in the coin being selected for sale
    let finalAmountForBackend: number;

    if (selectedCurrency === SelectedCurrency.NGN) {
      // NGN input -> COIN (Divide by NGN value of 1 Coin)
      finalAmountForBackend = inputAmountValue / assetToNgnRate;
    } else if (selectedCurrency === SelectedCurrency.USD) {
      // USD input -> COIN (Divide by USD value of 1 Coin)
      finalAmountForBackend = inputAmountValue / assetToUsdRate;
    } else {
      // Input is already in COIN
      finalAmountForBackend = inputAmountValue;
    }

    // Round to the coin's precision ONCE, right before sending
    finalAmountForBackend = Number(
      truncateToDecimals(
        finalAmountForBackend,
        sellData?.precisionDecimals ?? DEFAULT_COIN_DECIMAL_PRECISION
      )
    );

    confirmTransaction(
      {
        type: 'sell',
        amount: finalAmountForBackend,
        currency: defaultAssetValue,
      },
      {
        onSuccess: (response) => {
          setTransactionData(response.data);
          setShowSummaryModal(true);
        },
        onError: (error) => {
          alertApiError(error);
        },
      }
    );
  });

  const handleConfirm = (amount: string) => {
    setInternalSellAmount(amount);
    setShowSummaryModal(false);
    onConfirm();
  };

  if (isRatesFetching)
    return (
      <div className="grid h-full place-content-center py-10 text-center text-sm text-grey-3">
        Fetching wallet address...
      </div>
    );

  const amountError = form.formState.errors.amount?.message;
  // Check if the error message is a limit error.
  const isLimitError =
    amountError?.includes('Minimum amount') || amountError?.includes('Maximum amount');

  const currencyOptions = [
    SelectedCurrency.USD,
    SelectedCurrency.NGN,
    ...(selectedWallet ? [selectedWallet.toUpperCase()] : []),
  ];

  if (rates)
    return (
      <>
        {transactionData && (
          <SellFromBonusPayWalletSummary
            open={showSummaryModal}
            onClose={() => setShowSummaryModal(false)}
            transactionData={transactionData}
            onConfirm={handleConfirm}
          />
        )}

        <Form {...form}>
          <form id="sell-form" onSubmit={onSubmit} className="space-y-2.5">
            <p className="text-sm text-black dark:text-white">Select coin</p>

            <div className="relative">
              <p className="absolute right-4 top-5 z-10 mx-auto w-fit px-1 py-0.5 text-xs font-bold text-support-alte">
                {isSellAssetDataLoading ? 'Fetching rate...' : `Sell at ₦${ngnToUsdRate}/$`}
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
                          Balance: {assetBalance.toLocaleString()} {selectedWallet?.toUpperCase()}
                        </p>
                        {/* The Limits text is hardcoded based on the image */}
                        <div className="text-xs text-[#EB4335] dark:text-[#ED5A4C]">
                          {amountError && !isLimitError ? (
                            <FormMessage isAmountInputField />
                          ) : (
                            <div className="mt-2">
                              {isSellAssetDataLoading ? (
                                <p>Loading limit...</p>
                              ) : (
                                <div className="flex items-center gap-3">
                                  Limits
                                  <span>
                                    {getBuyLimit(amountLimit, selectedCurrency, selectedWallet, {
                                      minBuyAmount: sellData?.minSellAmount ?? 0,
                                      maxBuyAmount: sellData?.maxSellAmount ?? 0,
                                      precisionDecimals:
                                        sellData?.precisionDecimals ??
                                        DEFAULT_COIN_DECIMAL_PRECISION,
                                    })}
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
                    {
                      minBuyAmount: sellData?.minSellAmount ?? 0,
                      maxBuyAmount: sellData?.maxSellAmount ?? 0,
                      precisionDecimals:
                        sellData?.precisionDecimals ?? DEFAULT_COIN_DECIMAL_PRECISION,
                    }
                  )}
                />
              )}
            </div>
          </form>

          <>
            <p className="mt-4 text-xs font-medium text-black dark:text-white/90">
              You will receive
            </p>
            <div className="mt-2 flex items-center justify-between bg-[#F2F2F7] p-4 text-black dark:bg-[#171717] dark:text-white">
              <span className="item-center flex text-sm font-bold">
                ₦
                {ngnAmount.toLocaleString(undefined, {
                  minimumFractionDigits: FIAT_DECIMAL_PRECISION,
                  maximumFractionDigits: FIAT_DECIMAL_PRECISION,
                })}
              </span>
              <span className="text-xs">NGN</span>
            </div>

            <p className="my-6 text-sm text-[#003F87]">Includes all fees and charges</p>
          </>

          <div className="mt-20 flex justify-end gap-2 max-sm:flex-col max-sm:items-center max-sm:justify-center">
            <Button
              disabled={isConfirmingTransaction}
              onClick={onClose}
              type="button"
              variant="off-white"
              className="w-[10rem] dark:bg-[#171717] dark:text-white/70 dark:hover:bg-[#171717]/80 max-sm:w-full"
            >
              Cancel
            </Button>

            <Button
              disabled={!form.formState.isValid || !inputAmount}
              isLoading={isConfirmingTransaction}
              type="submit"
              className="w-full dark:text-white/70 sm:w-[10rem]"
              form="sell-form"
            >
              Continue
            </Button>
          </div>
        </Form>
      </>
    );

  return (
    <div className="grid h-full place-content-center py-10 text-center text-sm text-grey-3">
      {getApiError(ratesError) || 'Error fetching rates'}
    </div>
  );
}
