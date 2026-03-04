'use client';

import { ChangeEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  useGetBanksQuery,
  useValidateAccountNumberMutation,
} from '@/features/settings/hooks/useSettings';
import { Check, ChevronDown, LoaderCircle, Search } from 'lucide-react';
import useDetectClickOut from '@/hooks/useDetectClickOut';
import { cn } from '@/lib/utils';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { AnimatePresence, motion } from 'framer-motion';
import { Input } from './ui/input';

interface BankListProps {
  validatedAccountDetail: ValidatedAccount | null;
  setValidatedAccountDetail: (bank: ValidatedAccount | null) => void;
}

interface DrodownProps {
  bankList: BankData[] | undefined;
  selectedBank: BankData | null;
  onSelect: (selectedBank: BankData) => void;
}

const ACCOUNT_NUMBER_MAX_LENGTH = 10;

function Dropdown({ bankList, selectedBank, onSelect }: DrodownProps) {
  const [searchInputValue, setSearchInputValue] = useState<string>('');
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const filteredBankList = useMemo<BankData[]>(
    () =>
      bankList?.filter((bank) =>
        bank.name?.toLowerCase().startsWith(searchInputValue.toLowerCase())
      ) || [],
    [bankList, searchInputValue]
  );

  useEffect(() => {
    const searchInputElement = searchInputRef.current;
    if (searchInputElement) {
      setTimeout(() => {
        searchInputElement.focus();
      }, 100);
    }
  }, []);

  return (
    <>
      <div className="relative">
        <input
          ref={searchInputRef}
          type="text"
          className={cn(
            'w-full rounded-md border-none px-3 py-2.5 outline-none ring-1 ring-inset ring-input placeholder:text-sm hover:ring-1 hover:ring-primary-blue focus:ring-1 focus:ring-primary-blue',
            !searchInputValue && 'pl-8'
          )}
          placeholder="Search bank"
          value={searchInputValue}
          onChange={(e) => setSearchInputValue(e.target.value)}
        />
        {!searchInputValue && (
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-grey-2" size={14} />
        )}
      </div>

      <ul className="mt-2 flex-1 overflow-y-auto">
        {filteredBankList.map((bank) => {
          const isSelected = bank.code === selectedBank?.code;

          return (
            <li key={bank.code}>
              <button
                type="button"
                onClick={() => onSelect(bank)}
                className={cn(
                  'flex w-full items-center justify-between rounded-lg px-4 py-2.5 text-left text-sm font-medium capitalize',
                  isSelected &&
                    'border border-[#0053B4] text-[#0053B4] dark:border-primary-sky dark:text-primary-sky'
                )}
              >
                <span>{bank.name.toLowerCase()}</span>
                {isSelected && <Check size={13} className="text-[#0053B4]" />}
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export default function BankList({
  validatedAccountDetail,
  setValidatedAccountDetail,
}: BankListProps) {
  const [selectedBank, setSelectedBank] = useState<BankData | null>(null);
  const [accountNumberValue, setAccountNumberValue] = useState<string>('');

  const [validationErrorMessage, setValidationErrorMessage] = useState<string>('');
  const { data: bankList, isLoading: isBankListLoading } = useGetBanksQuery();
  const { mutate: validateBankAccountNumber, isPending: validatingBankAccountNumber } =
    useValidateAccountNumberMutation();
  const { open, setOpen, triggerRef, nodeRef } = useDetectClickOut<HTMLDivElement>();

  const { getApiError } = useHandleApiError();

  useEffect(() => {
    if (selectedBank && accountNumberValue.length === ACCOUNT_NUMBER_MAX_LENGTH) {
      validateBankAccountNumber(
        { accountNumber: accountNumberValue, bankCode: selectedBank.code },
        {
          onSuccess(res) {
            setValidatedAccountDetail({
              ...res.data,
            });
          },
          onError(error) {
            const errorMessage = getApiError(error);
            setValidationErrorMessage(errorMessage);
          },
        }
      );
    }
  }, [
    accountNumberValue,
    getApiError,
    selectedBank,
    setValidatedAccountDetail,
    validateBankAccountNumber,
  ]);

  const handleAccountNumberChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (validationErrorMessage) {
      setValidationErrorMessage('');
    }
    if (validatedAccountDetail) {
      setValidatedAccountDetail(null);
    }
    setAccountNumberValue(e.target.value.slice(0, ACCOUNT_NUMBER_MAX_LENGTH));
  };

  return (
    <div className="w-full">
      <div className="relative">
        <span className="mb-0.5 inline-block text-xs">Bank Name</span>
        <button
          ref={triggerRef}
          disabled={isBankListLoading}
          type="button"
          className={cn(
            'flex h-11 w-full items-center justify-between gap-2 truncate rounded-[0.313rem] bg-white px-3 py-2.5 text-sm capitalize ring-1 ring-inset ring-input focus:ring-2 focus:ring-primary-blue dark:bg-[#2E2E2E]',
            !selectedBank && 'text-grey-3'
          )}
        >
          {!isBankListLoading && (
            <>
              <span className="truncate">{selectedBank?.name?.toLowerCase() || 'Select Bank'}</span>
              <ChevronDown
                size={16}
                className={cn(
                  'shrink-0 text-grey-3 transition-all duration-300',
                  open ? 'scale-y-[-1]' : '-scale-y-1'
                )}
              />
            </>
          )}
          {isBankListLoading && (
            <>
              <span className="text-sm text-grey-2">Loading Banks...</span>
              <LoaderCircle size={14} className="animate-spin text-grey-2" />
            </>
          )}
        </button>
        {open && (
          <div
            ref={nodeRef}
            className="border-grey absolute left-0 top-[calc(100%+8px)] z-10 flex max-h-96 w-full flex-col rounded-lg border bg-white p-2 ring-grey-2 dark:bg-black"
          >
            <Dropdown
              selectedBank={selectedBank}
              onSelect={(value) => {
                setSelectedBank(value);
                setOpen(false);
              }}
              bankList={bankList?.data}
            />
          </div>
        )}
      </div>

      <div className="relative mt-2">
        <Input
          label="Account Number"
          type="number"
          inputMode="numeric"
          placeholder="Type account No."
          value={accountNumberValue}
          onChange={handleAccountNumberChange}
        />
        {validationErrorMessage && (
          <p className="absolute bottom-2 right-2 text-xs text-destructive">
            {validationErrorMessage}
          </p>
        )}
      </div>

      <AnimatePresence>
        {selectedBank &&
          accountNumberValue.length === ACCOUNT_NUMBER_MAX_LENGTH &&
          !validationErrorMessage && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ opactiy: { duration: 0.2 }, height: { duration: 0.3 } }}
              className="w-full"
            >
              <div className="flex w-full items-center gap-2 border-b border-[rgb(98,109,125,0.30)] px-2 py-3">
                {validatingBankAccountNumber && (
                  <div className="flex w-full items-center justify-between">
                    <span className="text-sm text-grey-3">Generating account name...</span>
                    <LoaderCircle size={14} className="animate-spin text-grey-2" />
                  </div>
                )}
                {!validatingBankAccountNumber && (
                  <>
                    <Check className="text-[#1E84FD]" size={14} />
                    <span className="text-sm font-medium capitalize text-grey-3">
                      {validatedAccountDetail?.accountName?.toLowerCase()}
                    </span>
                  </>
                )}
              </div>
            </motion.div>
          )}
      </AnimatePresence>
    </div>
  );
}
