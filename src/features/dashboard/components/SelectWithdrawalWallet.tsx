/* eslint-disable react/jsx-props-no-spreading */

'use client';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import { useToast } from '@/hooks/use-toast';
import useGetAssetList from '@/hooks/useGetAssetsList';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { truncateToDecimals } from '@/lib/helpers/truncateToDecimals';
import { cn } from '@/lib/utils';
import { validation, WithdrawValues } from '@/lib/validation';
import { useUser } from '@/providers/UserProvider';
import { zodResolver } from '@hookform/resolvers/zod';
import { CircleAlert, ScanLine, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { ControllerRenderProps, useForm } from 'react-hook-form';
import {
  useConfirmTransactionMutation,
  useGetAssetDataQuery,
  useValidateUsername,
} from '../hooks/queries';
import Wallets from './WalletsDropdown';

const DECIMAL_PRECISION = 8;
const QUICK_SELECT_PERCENTAGE = [25, 50, 75, 100];

interface SelectWithdrawalWalletProps {
  type: 'external' | 'username' | 'default-bank';
  defaultAsset?: CoinType;
  onClose: () => void;
  onConfirm: (
    transactionDetails: ConfirmTransactionData & {
      network: AssetNetworkValue;
      coin: CoinType;
      address?: string;
      username?: string;
      transferNote?: string;
    }
  ) => void;
}

export default function SelectWithdrawalWallet({
  type,
  defaultAsset,
  onClose,
  onConfirm,
}: SelectWithdrawalWalletProps) {
  const [selectedWallet, setSelectedWallet] = useState<CoinType | undefined>(defaultAsset);
  const [selectedNetwork, setSelectedNetwork] = useState<AssetNetworkValue>();
  const [activePercentage, setActivePercentage] = useState<number | null>(null);
  const [userFullname, setUserFullname] = useState<string | null>(null);
  const [usernameIsValidated, setUsernameIsValidated] = useState(false);

  const { user } = useUser();
  const { toast } = useToast();

  const withdrawalType = type === 'username' ? 'internal-send' : 'withdrawal';
  const { data: withdrawalAssetData, isLoading: isWithdrawalAssetDataLoading } =
    useGetAssetDataQuery(selectedWallet!, withdrawalType);

  const { assetsList, isAssetsListLoading } = useGetAssetList('deposit');
  const { data: assetData } = useGetAssetDataQuery(selectedWallet as CoinType, 'sell');

  const { mutate: validateUsername, isPending: isValidatingUsername } = useValidateUsername();

  const { mutate: confirmTransaction, isPending: isConfirmTransactionPending } =
    useConfirmTransactionMutation();
  const { alertApiError } = useHandleApiError();

  const balance = assetsList?.find((asset) => asset.currency === selectedWallet)?.balance;

  const selectedNetworkData = useMemo(() => {
    if (!withdrawalAssetData?.data?.networks || !selectedNetwork) return null;

    return withdrawalAssetData.data.networks.find((network) => network.value === selectedNetwork);
  }, [withdrawalAssetData, selectedNetwork]);

  const minWithdrawalAmount =
    type === 'username' ? withdrawalAssetData?.data.minimum : selectedNetworkData?.minWithdrawal;

  const form = useForm<WithdrawValues>({
    resolver: zodResolver(
      validation.withdraw({
        balance,
        type,
        minWithdrawal: minWithdrawalAmount,
      })
    ),
    defaultValues: {
      withdrawalAmount: '',
      address: '',
      username: '',
      transferNote: '',
    },
    mode: 'all',
  });
  const username = form.watch('username');
  const withdrawalAmount = form.watch('withdrawalAmount');
  const withdrawalAmountToNumber = Number(withdrawalAmount);

  // const debouncedSearch = useDebounce(username, DEBOUNCE_DELAY);

  // const totalAmountInUSD =
  //   assetData &&
  //   truncateToDecimals(
  //     assetData.data.assetusdRate * Number(withdrawalAmount),
  //     FIAT_DECIMAL_PRECISION
  //   );

  const usdEquivalent = useMemo(() => {
    if (type !== 'default-bank' || !withdrawalAmount || !selectedWallet) {
      return null;
    }

    const amountUsd =
      user?.user.wallet.find(
        (wallet) => wallet.currency?.toLowerCase() === selectedWallet.toLowerCase()
      )?.amountUSD || 0;

    return withdrawalAmountToNumber * amountUsd;
  }, [withdrawalAmountToNumber, withdrawalAmount, selectedWallet, type, user?.user.wallet]);

  const handlePaste = async () => {
    const clipboardText = await window.navigator.clipboard.readText();
    form.setValue('address', clipboardText, { shouldValidate: true });
  };

  // Revalidate when asset data changes
  useEffect(() => {
    if (withdrawalAmount) {
      form.trigger('withdrawalAmount');
    }
  }, [assetData, form, withdrawalAmount]);

  useEffect(() => {
    form.reset({ withdrawalAmount: '' });
    form.clearErrors('withdrawalAmount');
    setActivePercentage(null);
    setUsernameIsValidated(false);
  }, [selectedWallet, selectedNetwork, form]);

  // useEffect(() => {
  //   if (type !== 'username' || !debouncedSearch || debouncedSearch.trim().length === 0) {
  //     return;
  //   }

  //   validateUsername(
  //     { username: debouncedSearch.trim() },
  //     {
  //       onError: (error) => {
  //         setUserFullname(null);
  //         alertApiError(error);
  //       },
  //       onSuccess: (res) => {
  //         setUserFullname(res.data);

  //         toast({ title: 'Username found.' });
  //       },
  //     }
  //   );
  // }, [debouncedSearch, type, validateUsername, alertApiError, toast]);

  const handleValidateUsername = () => {
    if (type !== 'username' || !username || username.trim().length === 0) {
      return;
    }

    validateUsername(
      { username: username.trim() },
      {
        onError: (error) => {
          setUserFullname(null);
          setUsernameIsValidated(false);
          alertApiError(error);
        },
        onSuccess: (res) => {
          setUserFullname(res.data);
          setUsernameIsValidated(true);

          toast({ title: 'Username found.' });
        },
      }
    );
  };

  const handleQuickSelect = (percentage: number) => {
    if (!assetData?.data) return;

    if (percentage === activePercentage) {
      form.setValue('withdrawalAmount', '', { shouldValidate: false });
      form.clearErrors('withdrawalAmount');
      setActivePercentage(null);
    } else {
      const percentageDecimal = percentage / 100;
      const calculatedAmount = balance && balance * percentageDecimal;
      // const decimalPrecision =
      // sellAssetData.data.precisionDecimals || DEFAULT_COIN_DECIMAL_PRECISION;

      // Round down to precision
      const roundedAmount = truncateToDecimals(calculatedAmount!, DECIMAL_PRECISION);

      form.setValue('withdrawalAmount', String(roundedAmount), {
        shouldValidate: false,
      });
      setActivePercentage(percentage);
    }
  };

  // Handle input change with decimal precision
  const handleOnChangeInput = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: ControllerRenderProps<WithdrawValues, 'withdrawalAmount'>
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

    // Remove non-numeric characters except decimal point
    value = value.replace(/[^0-9.]/g, '');

    // Prevent multiple decimal points
    const parts = value.split('.');
    if (parts.length > 2) {
      return;
    }

    // Restrict to precision decimals
    //   const decimalPrecision =
    //  sellAssetData?.data?.precisionDecimals || DEFAULT_COIN_DECIMAL_PRECISION;
    if (parts.length === 2) {
      if (parts[1].length > DECIMAL_PRECISION) {
        value = `${parts[0]}.${parts[1].substring(0, DECIMAL_PRECISION)}`;
      }
    }

    field.onChange(value);

    // Clear active percentage on manual input
    if (activePercentage !== null && value !== oldValue) {
      setActivePercentage(null);
    }
  };

  const onSubmit = form.handleSubmit((data) => {
    if (!selectedWallet || !selectedNetwork) return;
    const amount = selectedNetworkData?.gasFee
      ? Number(data.withdrawalAmount) - selectedNetworkData.gasFee
      : Number(data.withdrawalAmount);

    if (type === 'external') {
      confirmTransaction(
        {
          amount,
          currency: selectedWallet,
          network: selectedNetwork,
          type: 'external-send',
        },
        {
          onSuccess: (response) => {
            onConfirm({
              ...response.data,
              network: selectedNetwork,
              coin: selectedWallet,
              address: data.address,
              username: data.username,
              transferNote: data.transferNote,
            });
            setUserFullname(null);
          },
          onError: (error) => alertApiError(error),
        }
      );
    } else {
      confirmTransaction(
        {
          amount: Number(data.withdrawalAmount),
          currency: selectedWallet,
          username: data.username,
          type: 'internal-send',
        },
        {
          onSuccess: (response) => {
            onConfirm({
              ...response.data,
              network: selectedNetwork,
              coin: selectedWallet,
              address: data.address,
              username: data.username,
              transferNote: data.transferNote,
            });
            setUserFullname(null);
          },
          onError: (error) => alertApiError(error),
        }
      );
    }
  });

  const networkOptions = useMemo(() => {
    return (
      assetsList?.find((asset) => asset.currency.toLowerCase() === selectedWallet?.toLowerCase())
        ?.networks || []
    );
  }, [assetsList, selectedWallet]);

  useEffect(() => {
    if (networkOptions.length > 0) {
      setSelectedNetwork(networkOptions[0].value);
    }
  }, [networkOptions]);

  if (isAssetsListLoading)
    return (
      <div className="grid h-full place-content-center py-10 text-center text-sm text-grey-3">
        Fetching wallet address...
      </div>
    );

  const amountError = form.formState.errors.withdrawalAmount?.message;
  const isMinimumError = amountError?.includes('Minimum withdrawal');

  const minLimitDisplay =
    !minWithdrawalAmount || !selectedWallet
      ? null
      : `Minimum withdrawal: ${minWithdrawalAmount} ${selectedWallet.toUpperCase()}`;

  if (assetsList)
    return (
      <Form {...form}>
        <form onSubmit={onSubmit}>
          <div className="mb-2 text-sm font-light">Select Coin</div>

          <Wallets
            selectedWallet={selectedWallet}
            onChange={async (wallet) => {
              setSelectedWallet(wallet);
              if (withdrawalAmount) {
                await form.trigger('withdrawalAmount');
              }
            }}
            assetsList={assetsList}
          />

          <div className="mt-2 space-y-2.5 p-2.5">
            {type !== 'username' && (
              <label htmlFor="network" className="flex flex-col">
                <span className="pb-2 text-xs"> Network</span>
                <Select
                  value={selectedNetwork}
                  defaultValue={networkOptions[0].value}
                  onValueChange={(value: AssetNetworkValue) => {
                    setSelectedNetwork(value);
                  }}
                >
                  <SelectTrigger id="network" className="w-full bg-white dark:bg-[#0A0A0A]">
                    <SelectValue placeholder="Select Network" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {networkOptions.map((network) => (
                        <SelectItem key={network.value} value={network.value}>
                          {network.name.toUpperCase()}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </label>
            )}

            {type === 'external' && (
              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <p className="text-xs leading-6">Wallet Address</p>
                    <div className="relative">
                      <FormControl {...field}>
                        <Input
                          type="text"
                          placeholder="Enter recipient's address"
                          className="pr-12 dark:bg-transparent"
                        />
                      </FormControl>
                      <button
                        type="button"
                        className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-2.5 rounded-md px-1 py-0.5 text-primary-blue hover:bg-primary-blue hover:text-white"
                        onClick={handlePaste}
                      >
                        {/* <span className="text-sm">Paste</span> */}
                        <ScanLine size={16} />
                      </button>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}
            {type === 'username' && (
              <div className="space-y-4">
                <div>
                  <FormField
                    control={form.control}
                    name="username"
                    render={({ field }) => (
                      <FormItem>
                        <p className="text-xs leading-6">Search Username</p>
                        <div className="relative">
                          <div className="absolute left-2 top-1/2 z-10 -translate-y-1/2 text-gray-400">
                            <Search className="size-6 text-black/50 dark:text-white/50" />
                          </div>
                          <FormControl {...field}>
                            <Input
                              type="text"
                              placeholder="Type username"
                              className="pl-10 dark:bg-transparent"
                              onChange={(e) => field.onChange(e)}
                            />
                          </FormControl>
                          {!isValidatingUsername ? (
                            <Button
                              type="button"
                              onClick={handleValidateUsername}
                              className="w-auto' absolute right-3 top-1/2 h-auto -translate-y-1/2 rounded-full px-2 py-1 text-xs"
                            >
                              Search
                            </Button>
                          ) : (
                            <div className="absolute right-3 top-1/2 -translate-y-1/2">
                              <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-blue border-t-transparent" />
                            </div>
                          )}
                          {/* <button
                          type="button"
                          className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-2.5 rounded-md px-1 py-0.5 text-primary-blue hover:bg-primary-blue hover:text-white"
                          onClick={handlePaste}
                        >
                          <span className="text-sm">Paste</span>
                          <ScanLine size={16} />
                        </button> */}
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {userFullname && (
                    <div className="mt-1 w-full rounded-md border border-primary-blue/50 bg-primary-blue/10 px-2 py-1 text-sm text-black/80 dark:text-white/80">
                      <p className="text-sm">
                        A user with the username <strong>{form.watch('username')}</strong> found.
                        Please proceed.
                      </p>
                      <span className="font-medium">User&apos;s fullname:</span>
                      <strong className="pl-2 text-sm font-semibold text-[#003371] dark:text-blue-400">
                        {userFullname}
                      </strong>{' '}
                    </div>
                  )}
                </div>
              </div>
            )}

            <FormField
              control={form.control}
              name="withdrawalAmount"
              render={({ field }) => (
                <FormItem>
                  <p className="text-xs leading-6">Amount</p>
                  <div className="relative">
                    <FormControl>
                      <Input
                        type="text"
                        inputMode="decimal"
                        placeholder="0.00"
                        className="pr-14 dark:bg-transparent"
                        value={field.value}
                        onBlur={field.onBlur}
                        name={field.name}
                        ref={field.ref}
                        onChange={(e) => handleOnChangeInput(e, field)}
                      />
                    </FormControl>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md bg-[#F4F4F4] px-2 text-xs font-bold dark:bg-[#171717] dark:text-white/90">
                      {selectedWallet?.toUpperCase()}
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs max-sm:flex-col max-sm:items-start">
                    <p className="pt-1.5 dark:text-white/90">
                      Balance: {balance} {selectedWallet?.toUpperCase()}
                    </p>

                    <div className="text-xs text-[#EB4335] dark:text-[#ED5A4C]">
                      {amountError && !isMinimumError ? (
                        <FormMessage />
                      ) : (
                        <div className="pt-1.5">
                          {isWithdrawalAssetDataLoading && <p>Loading limits...</p>}
                          {minWithdrawalAmount && (
                            <div className="flex items-center gap-3">
                              <span>{minLimitDisplay}</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </FormItem>
              )}
            />
            {type === 'default-bank' && (
              <div className="relative">
                <Input
                  readOnly
                  placeholder="0.00"
                  value={usdEquivalent ? usdEquivalent.toLocaleString() : ''}
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 px-1 text-sm text-primary-blue">
                  USD
                </div>
              </div>
            )}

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
                    disabled={!assetData?.data}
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

            {isMinimumError && amountError && (
              <div className="mt-[30px] flex items-center rounded-md border border-[#F2B8B5] bg-[#FCEEEE] p-3 text-sm font-normal text-[#080808] dark:border-red-500 dark:bg-[#171717] dark:text-white">
                <span className="mr-2 align-middle text-xl leading-none">
                  <CircleAlert className="size-4 text-red-500" />
                </span>
                {amountError} {selectedWallet?.toUpperCase()}
              </div>
            )}

            {/* Textarea section  */}
            {type === 'username' && (
              <div className="pt-4">
                <p className="mb-1.5 text-xs dark:text-white">Withdrawal Note (optional)</p>
                <textarea
                  {...form.register('transferNote')}
                  placeholder="Reason for withdrawal"
                  className="max-h-[69px] min-h-[69px] w-full resize-none rounded-md bg-transparent px-3 py-1.5 text-xs ring-1 ring-gray-400 placeholder:text-xs placeholder:text-grey-3 hover:ring-1 hover:ring-primary-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-blue dark:ring-[#C2C4CF] dark:placeholder:text-[#585858] dark:hover:ring-[#C2C4CF] dark:focus-visible:ring-[#C2C4CF]"
                />
              </div>
            )}

            {type !== 'username' && (
              <p className="text-sm text-red-500">
                Network fee: {selectedNetworkData?.gasFee} {selectedWallet?.toUpperCase()}
              </p>
            )}

            {/* Total amount */}
            <div className="pt-5">
              <p className="mb-1 text-xs font-medium text-black dark:text-white/90">
                You will receive
              </p>
              <div className="flex items-center justify-between bg-[#F2F2F7] p-4 text-black dark:bg-[#171717] dark:text-white">
                <span className="item-center flex text-sm font-bold">
                  {withdrawalAmountToNumber > 0 &&
                  type === 'external' &&
                  selectedNetworkData?.gasFee
                    ? withdrawalAmountToNumber - selectedNetworkData.gasFee
                    : withdrawalAmountToNumber}
                </span>
                <span className="text-xs uppercase">{selectedWallet}</span>
              </div>
            </div>

            {/* {selectedNetwork && (
              <div className="flex items-center gap-1.5 rounded-lg border border-primary-yellow bg-[rgba(224,194,36,0.06)] p-3.5 dark:bg-[#FFF9D8] dark:text-black">
                <IoIosAlert className="shrink-0 text-tertiary-red" />
                <span className="text-sm">
                  Please ensure that the receiving address is on{' '}
                  <b>
                    {networkOptions
                      .find((network) => network.value === selectedNetwork)
                      ?.name?.toUpperCase()}
                  </b>{' '}
                  Network to avoid loss of asset.
                </span>
              </div>
            )} */}
          </div>
          <div className="flex justify-end gap-2.5">
            <Button
              onClick={onClose}
              variant="off-white"
              className="mt-5 hidden w-full sm:block sm:w-[10.063rem]"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!form.formState.isValid || (type === 'username' && !usernameIsValidated)}
              isLoading={isConfirmTransactionPending}
              className="mt-5 block w-full sm:w-[10.063rem]"
            >
              Continue
            </Button>
          </div>
        </form>
      </Form>
    );

  return (
    <div className="grid h-full place-content-center py-10 text-center text-sm text-grey-3">
      No wallet address found
    </div>
  );
}
