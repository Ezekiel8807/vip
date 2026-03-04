'use client';

/* eslint-disable react/jsx-props-no-spreading */

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { getCoinDetails } from '@/lib/helpers/getCoinDetails';
import { GlobalTopUpDetails } from '@/lib/types';
import { cn } from '@/lib/utils';
import { GlobalTopUpFormValues, validation } from '@/lib/validation';
import { useUser } from '@/providers/UserProvider';
import { zodResolver } from '@hookform/resolvers/zod';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { ControllerRenderProps, useForm } from 'react-hook-form';
import { IoMdCheckmark } from 'react-icons/io';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import { useAutoDetectNetworkProvider, useGetNetworkOperators } from '../hooks/queries';

const AMOUNT_REGEX = /^\d*\.?\d*$/;
const QUICK_SELECT_AIRTIME_AMOUNT = [50, 100, 200, 300];
const DATA_SUPPORTED_NETWORKS = ['mtn', 'airtel', 'glo', 'etisalat', '9mobile', 't2 mobile'];

const enum TopType {
  AIRTIME = 'airtime',
  DATA = 'data',
}

interface LocalTopUpModalProps {
  title: string;
  onContinue: (details: GlobalTopUpDetails) => void;
}

export default function GlobalTopUp({ title, onContinue }: LocalTopUpModalProps) {
  const [topUpType, setTopUpType] = useState<TopType>(TopType.AIRTIME);
  const [activeAirtimeAmount, setActiveAirtimeAmount] = useState<number | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<string>('NG');

  const { getApiError } = useHandleApiError();
  const { user } = useUser();

  const form = useForm<GlobalTopUpFormValues>({
    resolver: zodResolver(validation.globalMobileTopUp),
    defaultValues: {
      phoneNumber: '',
      amount: '',
      currency: '',
    },
    mode: 'onChange',
  });

  const amount = form.watch('amount');
  const phoneNumber = form.watch('phoneNumber');
  const selectedCurrency = form.watch('currency');
  const isPhoneNumberValid = !!phoneNumber && phoneNumber.length >= 11;

  const {
    data: networkData,
    isLoading: isDetectingNetwork,
    error: detectNetworkError,
  } = useAutoDetectNetworkProvider({
    countryCode: selectedCountry,
    phoneNumber,
    enabled: isPhoneNumberValid,
  });
  const { data: operators, error: isOperatorError } = useGetNetworkOperators(selectedCountry);

  // mtn,glo,airtel,T2 moile(9mobile)
  const detectedPopularAfricaNetWorkBrand = DATA_SUPPORTED_NETWORKS.find((n) =>
    networkData?.name?.toLowerCase().includes(n)
  );

  const supportsDataPlans = !!detectedPopularAfricaNetWorkBrand;

  const { setValue } = form;
  useEffect(() => {
    if (!supportsDataPlans && topUpType === TopType.DATA) {
      setTopUpType(TopType.AIRTIME);
      setValue('amount', '');
    }
  }, [supportsDataPlans, topUpType, setValue]);

  const airtimeOperator = operators?.find(
    (operator) =>
      operator.data === false &&
      operator.bundle === false &&
      operator.pin === false &&
      detectedPopularAfricaNetWorkBrand &&
      operator.name.toLowerCase().includes(detectedPopularAfricaNetWorkBrand)
  );

  const dataOperator = operators?.find(
    (operator) =>
      operator.data === true &&
      operator.bundle === false &&
      detectedPopularAfricaNetWorkBrand &&
      operator.name.toLowerCase().includes(detectedPopularAfricaNetWorkBrand) &&
      operator.name.toLowerCase().includes('data')
  );

  const dataPlanOptions =
    dataOperator?.localFixedAmounts.map((fixedAmount) => ({
      fixedAmount,
      description:
        dataOperator.localFixedAmountsDescriptions[fixedAmount.toFixed(2)] ?? `₦${amount}`,
    })) ?? [];

  const otherContinentsOperators = operators?.find(
    (operator) => operator.name === networkData?.name
  );

  const finalOperatorId =
    topUpType === TopType.DATA
      ? dataOperator?.operatorId
      : (airtimeOperator?.operatorId ?? otherContinentsOperators?.operatorId);

  const onSubmit = form.handleSubmit((data) => {
    if (!finalOperatorId || !networkData?.country.isoName) return;

    onContinue({
      phoneNumber: data.phoneNumber,
      operatorId: String(finalOperatorId),
      countryCode: networkData?.country.isoName,
      amount: Number(data.amount),
      currency: data.currency.toLowerCase(),
    });
  });

  const handleOnChangeInput = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: ControllerRenderProps<GlobalTopUpFormValues, 'amount'>
  ) => {
    const { value } = e.target;
    if (value === '' || AMOUNT_REGEX.test(value)) {
      field.onChange(value);
    }
  };

  const handleQuickSelectAirtimeAmount = (airtimeAmount: number) => {
    if (airtimeAmount === activeAirtimeAmount) {
      setActiveAirtimeAmount(null);
      form.setValue('amount', '', { shouldValidate: false });
    } else {
      setActiveAirtimeAmount(airtimeAmount);
      form.setValue('amount', String(airtimeAmount), { shouldValidate: false });
    }
  };

  const handleTopTypeChange = (type: TopType) => {
    setTopUpType(type);
    form.setValue('amount', '');
    if (type === TopType.DATA) {
      setActiveAirtimeAmount(null);
    }
  };

  return (
    <>
      <h5 className="my-6 text-center text-sm font-semibold">{title}</h5>
      <p className="mb-1 text-sm">Select country and enter number</p>
      <Form {...form}>
        <form id="top-up-form" className="space-y-1" onSubmit={onSubmit}>
          <div className="space-y-20">
            <div className="space-y-3">
              <FormField
                control={form.control}
                name="phoneNumber"
                render={() => (
                  <FormItem>
                    <div
                      tabIndex={-1}
                      className="rounded-md border pl-3 transition-all focus-within:border-transparent focus-within:ring-1 focus-within:ring-primary-blue focus-within:ring-offset-2 dark:border-[#585858] dark:focus-within:ring-primary-blue"
                    >
                      <PhoneInput
                        value={phoneNumber}
                        placeholder="Enter phone number"
                        international
                        defaultCountry="NG"
                        onCountryChange={(country) => setSelectedCountry(country || 'NG')}
                        onChange={(value) => {
                          form.setValue('phoneNumber', value || '', { shouldValidate: true });
                        }}
                        numberInputProps={{
                          inputMode: 'numeric',
                          type: 'tel',
                          className:
                            'placeholder:text-sm h-11 w-full bg-white px-3 py-2 focus:outline-none focus:ring-0 focus-visible:outline-none disabled:opacity-50 dark:bg-transparent dark:placeholder:text-[#585858]',
                        }}
                      />
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {isPhoneNumberValid && (
                <div className="flex items-center gap-2 text-sm">
                  {isDetectingNetwork ? (
                    <span className="text-gray-500">Detecting network provider...</span>
                  ) : (
                    networkData?.name && (
                      <>
                        <Image
                          src={networkData.logoUrls[0]}
                          alt={`${networkData.name} logo`}
                          width={100}
                          height={100}
                          className="size-8 rounded-full"
                        />
                        <span className="font-medium text-gray-700 dark:text-gray-300">
                          {networkData?.name}
                        </span>
                        <IoMdCheckmark className="text-green-600" />
                      </>
                    )
                  )}
                  {detectNetworkError && (
                    <span className="text-xs text-red-500">{getApiError(detectNetworkError)}</span>
                  )}
                </div>
              )}
            </div>

            {networkData?.name && (
              <>
                {supportsDataPlans && (
                  <div className="mx-auto flex w-fit items-center gap-4">
                    <button
                      type="button"
                      onClick={() => handleTopTypeChange(TopType.AIRTIME)}
                      className={cn(
                        'w-40 rounded-lg px-3 py-2 transition-colors',
                        topUpType === TopType.AIRTIME
                          ? 'bg-primary-blue text-white'
                          : 'bg-primary-blue/10'
                      )}
                    >
                      Airtime Recharge
                    </button>
                    <button
                      type="button"
                      onClick={() => handleTopTypeChange(TopType.DATA)}
                      className={cn(
                        'w-40 rounded-lg px-3 py-2 transition-colors',
                        topUpType === TopType.DATA
                          ? 'bg-primary-blue text-white'
                          : 'bg-primary-blue/10'
                      )}
                    >
                      Data Plan
                    </button>
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <p className="mb-1 text-xs">Select wallet to debit</p>
                    <FormField
                      control={form.control}
                      name="currency"
                      render={() => (
                        <FormItem>
                          <Select
                            value={selectedCurrency}
                            onValueChange={(value) => {
                              form.setValue('currency', value, { shouldValidate: true });
                            }}
                          >
                            <SelectTrigger className="px-3">
                              <SelectValue placeholder="Select wallet">
                                {selectedCurrency ? (
                                  <span className="uppercase">{selectedCurrency}</span>
                                ) : (
                                  'Select wallet'
                                )}
                              </SelectValue>
                            </SelectTrigger>
                            <SelectContent>
                              {user?.user.wallet.map((asset) => {
                                const { CoinLogo } = getCoinDetails(asset.currency);
                                return (
                                  <SelectItem
                                    key={asset.currency}
                                    value={asset.currency}
                                    className="uppercase"
                                  >
                                    <div className="flex items-center gap-3">
                                      <CoinLogo />
                                      {asset.currency}
                                    </div>
                                  </SelectItem>
                                );
                              })}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="w-full">
                    <p className="mb-1 text-xs">
                      {topUpType === TopType.DATA ? 'Select data plan' : 'Amount'}
                    </p>

                    {topUpType === TopType.AIRTIME ? (
                      <div>
                        <FormField
                          control={form.control}
                          name="amount"
                          render={({ field }) => (
                            <FormItem className="relative">
                              <FormControl>
                                <Input
                                  type="text"
                                  inputMode="decimal"
                                  placeholder="Enter amount (USD)"
                                  value={field.value}
                                  onBlur={field.onBlur}
                                  name={field.name}
                                  ref={field.ref}
                                  onChange={(e) => handleOnChangeInput(e, field)}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <div className="mt-2 flex space-x-2">
                          {QUICK_SELECT_AIRTIME_AMOUNT.map((selectAmount) => (
                            <Button
                              key={selectAmount}
                              type="button"
                              variant="white"
                              onClick={() => handleQuickSelectAirtimeAmount(selectAmount)}
                              className={cn(
                                'h-auto w-20 rounded-md border border-[#C2C4CF] px-0 py-1 text-center text-sm font-medium',
                                selectAmount === activeAirtimeAmount
                                  ? 'border-primary-blue bg-primary-blue text-white dark:border-white'
                                  : 'text-[#C2C4CF] hover:bg-off-white hover:text-black/50 dark:bg-transparent dark:hover:bg-gray-900/10 dark:hover:text-white/50'
                              )}
                            >
                              ${selectAmount}
                            </Button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <Select
                        value={amount}
                        onValueChange={(value) => {
                          form.setValue('amount', value, { shouldValidate: true });
                        }}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select a data plan" />
                        </SelectTrigger>
                        <SelectContent>
                          {dataPlanOptions.length > 0 ? (
                            dataPlanOptions.map((plan) => (
                              <SelectItem key={plan.fixedAmount} value={String(plan.fixedAmount)}>
                                <span>{plan.description}</span>
                                <span className="ml-2 text-xs text-muted-foreground">
                                  ₦{plan.fixedAmount.toLocaleString()}
                                </span>
                              </SelectItem>
                            ))
                          ) : (
                            <div className="px-3 py-2 text-sm text-muted-foreground">
                              {isOperatorError
                                ? getApiError(isOperatorError)
                                : 'No data plans available'}
                            </div>
                          )}
                        </SelectContent>
                      </Select>
                    )}
                  </div>
                </div>
              </>
            )}

            <Button
              type="submit"
              form="top-up-form"
              className="w-full dark:text-white/70"
              disabled={isDetectingNetwork || !networkData?.name}
            >
              Continue
            </Button>
          </div>
        </form>
      </Form>
    </>
  );
}
