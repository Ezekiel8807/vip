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
import { LocalTopUpDetails } from '@/lib/types';
import { cn } from '@/lib/utils';
import { LocalTopUpFormValues, validation } from '@/lib/validation';
import { useUser } from '@/providers/UserProvider';
import { zodResolver } from '@hookform/resolvers/zod';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { IoMdCheckmark } from 'react-icons/io';
import 'react-phone-number-input/style.css';
import { getCoinDetails } from '@/lib/helpers/getCoinDetails';
import { useAutoDetectNetworkProvider } from '../hooks/queries';
import LocalAirtimeTopUp from './LocalAirtimeTopUp';
import LocalDataTopUp from './LocalDataTopUp';

const enum TopType {
  AIRTIME = 'airtime',
  DATA = 'data',
}

interface LocalTopUpModalProps {
  title: string;
  onContinue: (details: LocalTopUpDetails) => void;
}

const getNetworkProvider = (name: string): string | null => {
  const lowerName = name.toLowerCase();
  if (lowerName.includes('mtn')) return 'mtn';
  if (lowerName.includes('airtel')) return 'airtel';
  if (lowerName.includes('glo')) return 'glo';
  if (lowerName.includes('t2 mobile') || lowerName.includes('9mobile')) return 'etisalat';
  return null;
};

export default function LocalTopUp({ title, onContinue }: LocalTopUpModalProps) {
  const [topUpType, setTopUpType] = useState<TopType>(TopType.AIRTIME);
  const [selectedDataVariation, setSelectedDataVariation] = useState<string | undefined>(undefined);

  const { user } = useUser();

  const form = useForm<LocalTopUpFormValues>({
    resolver: zodResolver(validation.localMobileTopUp),
    defaultValues: {
      phoneNumber: '',
      amount: '',
      networkProvider: '',
      currency: '',
      topUpType: TopType.AIRTIME,
      dataVariation: '',
    },
    mode: 'onChange',
  });

  const phoneNumber = form.watch('phoneNumber');
  const networkProvider = form.watch('networkProvider');
  const selectedCurrency = form.watch('currency');

  const isPhoneNumberValid = !!phoneNumber && phoneNumber.length >= 11;

  const {
    data: networkData,
    isLoading: isDetectingNetwork,
    error: detectNetworkError,
  } = useAutoDetectNetworkProvider({
    phoneNumber,
    enabled: isPhoneNumberValid,
  });

  const { setValue } = form;
  useEffect(() => {
    if (networkData?.name) {
      const detectedProvider = getNetworkProvider(networkData.name);
      if (detectedProvider) {
        setValue('networkProvider', detectedProvider, { shouldValidate: true });
      }
    } else if (detectNetworkError) {
      setValue('networkProvider', '', { shouldValidate: true });
    }
  }, [networkData, detectNetworkError, setValue]);

  const handleTopUpTypeChange = (type: TopType) => {
    setTopUpType(type);
    form.setValue('topUpType', type);
    if (type === TopType.AIRTIME) {
      form.setValue('dataVariation', '');
      setSelectedDataVariation(undefined);
      form.setValue('amount', '');
    } else {
      form.setValue('amount', '');
    }
  };

  const onSubmit = form.handleSubmit((data) => {
    onContinue({
      type: data.topUpType,
      phone: data.phoneNumber,
      amount: Number(data.amount),
      currency: data.currency.toLowerCase(),
      network: data.networkProvider,
      variation_code: data.topUpType === TopType.DATA ? data.dataVariation : '',
    });
  });

  const shouldShowForm = isPhoneNumberValid && networkProvider && !isDetectingNetwork;

  return (
    <>
      <h5 className="my-6 text-center text-sm font-semibold">{title}</h5>
      <p className="mb-1 text-sm">Enter contact</p>
      <Form {...form}>
        <form id="top-up-form" className="space-y-1" onSubmit={onSubmit}>
          <div className="space-y-20">
            <div className="space-y-3">
              {/* <FormField
                control={form.control}
                name="phoneNumber"
                render={() => (
                  <FormItem>
                    <PhoneInput
                      country={['NG']}
                      defaultValue={phoneNumber}
                      placeholder="Enter phone number"
                      onChange={(value) => {
                        form.setValue('phoneNumber', value || '', { shouldValidate: true });
                      }}
                    />
                    <FormMessage />
                  </FormItem>
                )}
              /> */}

              <div className="grid grid-cols-[auto,1fr] gap-1">
                <Input
                  className="w-14"
                  type="number"
                  inputMode="numeric"
                  readOnly
                  placeholder="+234"
                />
                <FormField
                  control={form.control}
                  name="phoneNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl {...field}>
                        <Input
                          type="text"
                          inputMode="numeric"
                          placeholder="E.g. 080xxxxxxxx"
                          maxLength={11}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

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
                    <span className="text-xs text-red-500">{detectNetworkError.message}</span>
                  )}
                </div>
              )}
            </div>

            {shouldShowForm && (
              <>
                <div className="mx-auto flex w-fit items-center gap-4">
                  <button
                    type="button"
                    onClick={() => handleTopUpTypeChange(TopType.AIRTIME)}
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
                    onClick={() => handleTopUpTypeChange(TopType.DATA)}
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
                              form.setValue('currency', value, {
                                shouldValidate: true,
                              });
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
                            <SelectContent className="">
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
                                      {asset.currency}{' '}
                                      {/* {asset.currency === 'ngn'
                                        ? asset.amount.toLocaleString()
                                        : asset.amount} */}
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
                    <p className="mb-1 text-xs">Amount</p>
                    {topUpType === TopType.AIRTIME ? (
                      <LocalAirtimeTopUp control={form.control} setValue={form.setValue} />
                    ) : (
                      <LocalDataTopUp
                        setValue={form.setValue}
                        selectedNetworkProvider={networkProvider}
                        selectedDataVariation={selectedDataVariation}
                        setSelectedDataVariation={setSelectedDataVariation}
                      />
                    )}
                  </div>
                </div>
              </>
            )}

            <Button
              type="submit"
              form="top-up-form"
              className="w-full dark:text-white/70"
              disabled={isDetectingNetwork || !networkProvider || !shouldShowForm}
            >
              Continue
            </Button>
          </div>
        </form>
      </Form>
    </>
  );
}
