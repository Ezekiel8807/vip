/* eslint-disable react/jsx-props-no-spreading */

'use client';

import { useHandleApiError } from '@/hooks/useHandleApiError';
import debounce from '@/lib/helpers/debounce';
import { cn } from '@/lib/utils';
import { zodResolver } from '@hookform/resolvers/zod';
import { CircleAlert, Repeat } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { ControllerRenderProps, useForm } from 'react-hook-form';

import Modal from '@/components/Modal';
import StatusModal from '@/components/StatusModal';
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
import { DEFAULT_COIN_DECIMAL_PRECISION } from '@/constants/defaultDecimalPrecision';
import { SwapValues, validation } from '@/lib/validation';
import { truncateToDecimals } from '@/lib/helpers/truncateToDecimals';
import SwapDetails from './SwapDetails';
import SwapList from './SwapList';
import TradeModalWrapper from './TradeModalWrapper';

import {
  useCreateSwapQuoteMutation,
  useGetSwapAssetDataQuery,
  useGetSwappableCoins,
  useGetWalletAddresses,
  useGetWalletsBalanceQuery,
} from '../hooks/queries';

const QUICK_SELECT_PERCENTAGE = [25, 50, 75, 100];
const SWAP_COUNTDOWN_DELAY = 5;
const QUOTE_DEBOUNCE_DELAY = 1000;

interface SwapModalProps {
  open: boolean;
  onClose: () => void;
  defaultAsset?: CoinType;
}

export default function SwapModal({ open, onClose, defaultAsset }: SwapModalProps) {
  const [showSwapDetails, setShowSwapDetails] = useState<boolean>(false);
  const [swapQuote, setSwapQuote] = useState<SwapQuote | null>(null);
  const [selectedSenderWallet, setSelectedSenderWallet] = useState<CoinType | null>(
    defaultAsset ?? null
  );
  const [selectedReceiverWallet, setSelectedReceiverWallet] = useState<CoinType | null>(null);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);
  const [countDown, setCountDown] = useState<number>(SWAP_COUNTDOWN_DELAY);
  const [activePercentage, setActivePercentage] = useState<number | null>(null);
  const [isSwitching, setIsSwitching] = useState<boolean>(false);

  const { data: swapAssetData, isLoading: isSwapAssetDataLoading } = useGetSwapAssetDataQuery(
    selectedSenderWallet!,
    selectedReceiverWallet!
  );

  const { data: walletAddresses, isLoading: isWalletAddressesLoading } =
    useGetWalletAddresses('deposit');
  const { data: walletsBalance, isLoading: isWalletsBalanceLoading } = useGetWalletsBalanceQuery();
  const { mutate: createSwapQuote, isPending: isCreatingSwapQuote } = useCreateSwapQuoteMutation();
  const { alertApiError } = useHandleApiError();

  // Get current balance for selected sender wallet
  // const senderBalance = useMemo(() => {
  //   if (!walletsBalance?.data || !selectedSenderWallet) return 0;
  //   return walletsBalance.data[selectedSenderWallet.toLowerCase() as CoinType] || 0;
  // }, [walletsBalance, selectedSenderWallet]);
  const senderBalance =
    walletsBalance?.data?.[selectedSenderWallet?.toLowerCase() as CoinType] || 0;

  const resolver = useMemo(
    () =>
      zodResolver(
        validation.swap({
          balance: senderBalance,
          minAmount: swapAssetData?.data?.minSwapAmount,
          maxAmount: swapAssetData?.data?.maxSwapAmount,
          selectedCoin: selectedSenderWallet || undefined,
        })
      ),
    [senderBalance, swapAssetData, selectedSenderWallet]
  );

  const form = useForm<SwapValues>({
    resolver,
    defaultValues: {
      amount: '',
    },
    mode: 'onChange',
  });

  const amount = form.watch('amount');

  const handleClose = () => {
    setShowSwapDetails(false);
    setShowSuccess(false);
    form.reset({ amount: '' });
    setSwapQuote(null);
    setActivePercentage(null);
    setCountDown(SWAP_COUNTDOWN_DELAY);
    onClose();
  };

  const allWallets = useMemo<CoinType[]>(
    () =>
      walletAddresses?.data.reduce<CoinType[]>((acc, curr) => {
        if (acc.indexOf(curr.currency?.toLowerCase() as CoinType) > -1) {
          return acc;
        }
        return [...acc, curr.currency?.toLowerCase() as CoinType];
      }, []) || [],
    [walletAddresses?.data]
  );

  useEffect(() => {
    if (!selectedSenderWallet && allWallets.length > 0) {
      setSelectedSenderWallet(allWallets[0]);
    }
  }, [allWallets, selectedSenderWallet]);

  const { data: swappableCoinsData, isLoading: isLoadingSwappable } =
    useGetSwappableCoins(selectedSenderWallet);

  const receiverWallets = useMemo<CoinType[]>(() => {
    if (!swappableCoinsData?.swappableCoins) return [];
    return swappableCoinsData.swappableCoins
      .map((coin) => coin.toLowerCase() as CoinType)
      .filter((coin) => allWallets.includes(coin));
  }, [swappableCoinsData, allWallets]);

  useEffect(() => {
    // isSwitching flag prevents auto-selection during wallet switch while new swappable coins data is loading, avoiding race conditions with stale data.
    if (isSwitching) {
      setIsSwitching(false);
      return;
    }

    if (receiverWallets.length > 0) {
      if (!selectedReceiverWallet || !receiverWallets.includes(selectedReceiverWallet)) {
        setSelectedReceiverWallet(receiverWallets[0]);
      }
    } else {
      setSelectedReceiverWallet(null);
    }
  }, [isSwitching, receiverWallets, selectedReceiverWallet]);

  useEffect(() => {
    form.reset({ amount: '' });
    form.clearErrors('amount');
    setActivePercentage(null);
    setSwapQuote(null);
  }, [selectedSenderWallet, form]);

  // Revalidate when swap asset data changes
  useEffect(() => {
    if (amount) {
      form.trigger('amount');
    }
  }, [swapAssetData, form, amount]);

  const debouncedCreateSwapQuote = useMemo(
    () =>
      debounce(async (payload: CreateSwapQuotePayload) => {
        createSwapQuote(
          { ...payload },
          {
            onSuccess: (response) => {
              setSwapQuote(response.data);
              setCountDown(SWAP_COUNTDOWN_DELAY);
            },
            onError: (error) => {
              alertApiError(error);
              setSwapQuote(null);
            },
          }
        );
      }, QUOTE_DEBOUNCE_DELAY),
    [createSwapQuote, alertApiError]
  );

  useEffect(() => {
    if (!selectedSenderWallet || !selectedReceiverWallet || !amount || !form.formState.isValid)
      return;

    debouncedCreateSwapQuote({
      source: selectedSenderWallet,
      target: selectedReceiverWallet,
      amount: Number(amount),
    });
  }, [
    selectedSenderWallet,
    selectedReceiverWallet,
    amount,
    form.formState.isValid,
    debouncedCreateSwapQuote,
  ]);

  // Countdown timer
  useEffect(() => {
    if (countDown === 0) return undefined;

    const interval = setInterval(() => {
      // setCountDown(countDown - 1);
      setCountDown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [countDown]);

  // Quick Select Handler
  const handleQuickSelect = (percentage: number) => {
    if (!swapAssetData?.data) return;

    if (percentage === activePercentage) {
      form.setValue('amount', '', { shouldValidate: false });
      form.clearErrors('amount');
      setActivePercentage(null);
    } else {
      const percentageDecimal = percentage / 100;
      const calculatedAmount = senderBalance * percentageDecimal;
      const decimalPrecision =
        swapAssetData.data.precisionDecimals || DEFAULT_COIN_DECIMAL_PRECISION;

      const roundedAmount = truncateToDecimals(calculatedAmount, decimalPrecision);

      form.setValue('amount', roundedAmount, {
        shouldValidate: false,
      });
      setActivePercentage(percentage);
    }
  };

  // Handle input change with decimal precision
  const handleOnChangeInput = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: ControllerRenderProps<SwapValues, 'amount'>
  ) => {
    let { value } = e.target;
    const oldValue = field.value;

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

    const decimalPrecision =
      swapAssetData?.data?.precisionDecimals || DEFAULT_COIN_DECIMAL_PRECISION;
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

  // Switch handler - just swap the two selected wallets
  const handleSwitch = () => {
    setIsSwitching(true);

    const tempSender = selectedSenderWallet;
    const tempReceiver = selectedReceiverWallet;

    setSelectedSenderWallet(tempReceiver);
    setSelectedReceiverWallet(tempSender);

    form.reset({ amount: '' });
    setSwapQuote(null);
    setActivePercentage(null);
  };

  // Format limits for display
  const limitsDisplay =
    !swapAssetData?.data || !selectedSenderWallet
      ? null
      : `${swapAssetData.data.minSwapAmount} - ${swapAssetData.data.maxSwapAmount} ${selectedSenderWallet.toUpperCase()}`;

  if (
    isWalletAddressesLoading ||
    isWalletsBalanceLoading ||
    isLoadingSwappable ||
    !selectedSenderWallet ||
    !selectedReceiverWallet
  ) {
    return (
      <TradeModalWrapper title="Swap" open={open} onClose={onClose} onGoBack={onClose}>
        <div className="grid h-full place-content-center py-10">
          <div className="flex flex-col items-center gap-3">
            <svg className="h-10 w-10 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span className="text-sm text-grey-3">Fetching assets...</span>
          </div>
        </div>
      </TradeModalWrapper>
    );
  }

  const amountError = form.formState.errors.amount?.message;
  const isLimitError =
    amountError?.includes('Minimum amount') || amountError?.includes('Maximum amount');

  if (walletsBalance?.data && Object.keys(walletsBalance?.data).length > 0)
    return (
      <TradeModalWrapper title="Swap" open={open} onClose={handleClose} onGoBack={onClose}>
        <Modal open={showSwapDetails} onClose={() => setShowSwapDetails(false)}>
          {swapQuote && (
            <SwapDetails
              swapQuote={swapQuote}
              onSuccess={() => {
                setShowSwapDetails(false);
                setShowSuccess(true);
              }}
              setSwapQuote={setSwapQuote}
              countDown={countDown}
              setCountDown={setCountDown}
            />
          )}
        </Modal>

        <p className="ml-2 text-xs leading-8">Select Coins</p>
        <div className="primary-border rounded-2xl border bg-[#C2C4CF1F] p-3 sm:h-[5.875rem]">
          <div className="text-xs text-[#A5A5A5]">You pay</div>
          <div className="mt-1.5 flex flex-row gap-4 sm:items-center sm:justify-between">
            <SwapList
              wallets={allWallets}
              selectedWallet={selectedSenderWallet}
              onChange={(wallet) => setSelectedSenderWallet(wallet)}
            />
          </div>
        </div>

        <div className="flex flex-col">
          <div className="relative mt-2 space-y-5">
            <div className="primary-border rounded-2xl border p-3">
              <Form {...form}>
                <form className="space-y-2.5">
                  <FormField
                    control={form.control}
                    name="amount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Amount</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Input
                              type="text"
                              inputMode="decimal"
                              placeholder="0.00"
                              value={field.value}
                              onBlur={field.onBlur}
                              name={field.name}
                              ref={field.ref}
                              onChange={(e) => handleOnChangeInput(e, field)}
                            />
                            <span className="absolute right-4 top-1/4 rounded-md bg-black/20 p-0.5 px-2 text-xs font-semibold text-black dark:bg-white/20 dark:text-white">
                              {selectedSenderWallet?.toUpperCase()}
                            </span>
                          </div>
                        </FormControl>

                        <div className="flex items-center justify-between text-xs max-sm:flex-col max-sm:items-start">
                          <p className="mt-2 dark:text-white/90">
                            Balance: {senderBalance} {selectedSenderWallet?.toUpperCase()}
                          </p>

                          <div className="text-xs text-[#EB4335] dark:text-[#ED5A4C]">
                            {amountError && !isLimitError ? (
                              <FormMessage />
                            ) : (
                              <div className="mt-2">
                                {isSwapAssetDataLoading && <p>Loading limits...</p>}
                                {swapAssetData?.data && (
                                  <div className="flex items-center gap-3">
                                    Limits <span>{limitsDisplay}</span>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      </FormItem>
                    )}
                  />
                </form>
              </Form>

              <div className="mt-[30px]">
                <p className="mb-2 text-sm font-medium">Quick Select</p>
                <div className="flex space-x-2">
                  {QUICK_SELECT_PERCENTAGE.map((percentage) => (
                    <Button
                      key={percentage}
                      type="button"
                      variant="white"
                      onClick={() => handleQuickSelect(percentage)}
                      disabled={!swapAssetData?.data}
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
                <div className="mt-[30px] flex items-center rounded-md border border-[#F2B8B5] bg-[#FCEEEE] p-3 text-sm font-normal text-[#080808] dark:border-red-500 dark:bg-[#171717] dark:text-white">
                  <span className="mr-2 align-middle text-xl leading-none">
                    <CircleAlert className="size-4 text-red-500" />
                  </span>
                  {amountError}
                </div>
              )}
            </div>

            <div className="primary-border rounded-2xl border bg-[#C2C4CF1F] p-3 sm:h-[5.875rem]">
              <div className="items flex justify-between">
                <div className="text-xs text-[#A5A5A5]">You get</div>
                {/* {(isWalletAddressesLoading ||
                  isWalletsBalanceLoading ||
                  isLoadingSwappable ||
                  !selectedSenderWallet ||
                  !selectedReceiverWallet) && (
                  <span className="text-sm text-grey-3">Fetching swappable pairs...</span>
                )} */}
                {receiverWallets.length === 0 && !isLoadingSwappable && (
                  <div className="mt-2 text-xs text-red-500">
                    No swappable pairs available for {selectedSenderWallet?.toUpperCase()}
                  </div>
                )}
              </div>
              <div className="relative mt-1.5 flex flex-row items-center gap-4 sm:justify-between">
                <SwapList
                  wallets={receiverWallets}
                  selectedWallet={selectedReceiverWallet}
                  onChange={(wallet) => setSelectedReceiverWallet(wallet)}
                />

                {isCreatingSwapQuote ? (
                  <div className="items flex justify-between">
                    <div className="flex gap-2 text-xs text-[#A5A5A5]">
                      <span className="font-bold text-tertiary-green">Fetching quote...</span>
                    </div>
                  </div>
                ) : (
                  <div>
                    <input
                      className="w-full border-none text-right font-bold outline-none dark:bg-transparent sm:mt-0 sm:w-24"
                      type="text"
                      placeholder="0.00"
                      readOnly
                      value={swapQuote?.amountReceived ? swapQuote?.amountReceived : ''}
                    />
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleSwitch}
                  aria-label="Switch sender and receiver wallets"
                  className="absolute -top-11 left-1/2 z-10 grid size-9 -translate-x-1/2 -translate-y-1/2 place-content-center rounded-full border-[2px] border-black bg-primary-blue hover:bg-primary-blue/90 dark:border-white dark:hover:bg-primary-blue/80 sm:size-7"
                >
                  <Repeat className="text-white" size={12} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-2.5">
          <Button
            onClick={handleClose}
            variant="off-white"
            className="mt-5 hidden w-full dark:bg-[#171717] dark:text-white/70 dark:hover:bg-[#171717]/80 sm:block sm:w-[10.063rem]"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            onClick={() => setShowSwapDetails(true)}
            className="mt-5 block w-full tabular-nums dark:text-white/70 sm:w-[10.063rem]"
            disabled={!form.formState.isValid || !swapQuote || receiverWallets.length === 0}
          >
            Swap {swapQuote && countDown > 0 && `(0:0${countDown}s)`}
          </Button>
        </div>

        <StatusModal
          type="success"
          open={showSuccess}
          title="Success"
          onClose={handleClose}
          description={`Swap Successful.\nYou have successfully swapped ${amount} ${selectedSenderWallet?.toUpperCase()} for ${swapQuote?.amountReceived || 0} ${selectedReceiverWallet?.toUpperCase()}`}
        />
      </TradeModalWrapper>
    );

  return (
    <TradeModalWrapper title="Swap" open={open} onClose={onClose} onGoBack={onClose}>
      <div className="grid h-full place-content-center py-10 text-center text-sm text-grey-3">
        No wallet address found
      </div>
    </TradeModalWrapper>
  );
}
