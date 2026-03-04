import useDetectClickOut from '@/hooks/useDetectClickOut';
import capitalizeFirst from '@/lib/helpers/capitalizeFirst';
import { cn } from '@/lib/utils';
import dayjs from 'dayjs';
import { useMemo, useState } from 'react';
import { FaCaretRight } from 'react-icons/fa';
import { FiCheck } from 'react-icons/fi';

interface TransactionFilterProps {
  setFilter: (filter: TransactionFilter) => void;
}

interface Filter {
  label: string;
  value: string;
  options: {
    label: string;
    onClick: () => void;
  }[];
}

const transactionCategories: TransactionCategory[] = [
  'buy',
  'sell',
  'deposit',
  'withdrawal',
  'swap',
];

const assetTypes: CoinType[] = ['ngn', 'usdt', 'btc', 'eth', 'bnb', 'sol', 'usdc', 'trx'];

export default function TransactionFilter({ setFilter }: TransactionFilterProps) {
  const [activeFilter, setActiveFilter] = useState<string>('');
  const { triggerRef, nodeRef, open, setOpen } = useDetectClickOut<HTMLUListElement>();

  const filters: Filter[] = useMemo(
    () => [
      {
        label: 'Date Range',
        value: 'startDate',
        options: [
          {
            label: 'All',
            onClick: () => {
              setFilter({});
            },
          },
          {
            label: 'Today',
            onClick: () => {
              setFilter({
                startDate: dayjs().startOf('day').format('YYYY-MM-DD'),
                endDate: dayjs().endOf('day').format('YYYY-MM-DD'),
              });
            },
          },
          {
            label: 'Yesterday',
            onClick: () => {
              setFilter({
                startDate: dayjs().subtract(1, 'day').startOf('day').format('YYYY-MM-DD'),
                endDate: dayjs().subtract(1, 'day').endOf('day').format('YYYY-MM-DD'),
              });
            },
          },
          {
            label: 'This Week',
            onClick: () => {
              setFilter({
                startDate: dayjs().startOf('week').format('YYYY-MM-DD'),
                endDate: dayjs().endOf('week').format('YYYY-MM-DD'),
              });
            },
          },
          {
            label: 'This Month',
            onClick: () => {
              setFilter({
                startDate: dayjs().startOf('month').format('YYYY-MM-DD'),
                endDate: dayjs().endOf('month').format('YYYY-MM-DD'),
              });
            },
          },
        ],
      },
      {
        label: 'Transaction Type',
        value: 'category',
        options: transactionCategories.map((option) => ({
          label: option,
          onClick: () => {
            setFilter({ category: option });
          },
        })),
      },
      {
        label: 'Asset Type',
        value: 'asset',
        options: assetTypes.map((option) => ({
          label: option.toUpperCase(),
          onClick: () => {
            setFilter({ transactionType: 'wallet', asset: option });
          },
        })),
      },
    ],
    [setFilter]
  );

  return (
    <div className="relative">
      <button
        type="button"
        className="block text-xs text-primary-blue underline disabled:cursor-progress dark:text-primary-sky"
        ref={triggerRef}
      >
        Filter {activeFilter && `by: ${activeFilter}`}
      </button>

      {open && (
        <ul
          ref={nodeRef}
          className="primary-border absolute right-0 top-[calc(100%+1rem)] overflow-hidden rounded-md border bg-white shadow-md dark:bg-[#0A0A0A]"
        >
          {filters.map((item) => (
            <li key={item.label} className="group">
              <div
                className={cn(
                  'relative flex w-[8.75rem] items-center justify-between px-2.5 py-2.5 text-xs',
                  activeFilter.includes(item.label)
                    ? 'bg-primary-blue/70 text-white dark:bg-primary-sky/50'
                    : 'group-hover:bg-primary-blue'
                )}
              >
                <span className="group-hover:text-white">{item.label}</span>
                <FaCaretRight
                  className={cn(
                    'text-tertiary-placeholder group-hover:rotate-90 group-hover:text-white',
                    activeFilter.toLowerCase().includes(item.label) && 'text-white'
                  )}
                />
              </div>
              <ul className="primary-border hidden w-[8.75rem] border border-y-[2px] bg-white group-hover:block dark:bg-[#0A0A0A]">
                {item.options.map((option) => (
                  <li key={option.label}>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveFilter(`${item.label} (${capitalizeFirst(option.label)})`);
                        option.onClick();
                        setOpen(false);
                      }}
                      className={cn(
                        'flex w-full items-center justify-between px-2.5 py-2.5 text-xs capitalize text-black',
                        activeFilter.toLowerCase().includes(option.label.toLowerCase())
                          ? 'bg-primary-blue/70 text-white dark:bg-primary-sky/50'
                          : 'hover:bg-primary-blue/90 hover:text-white dark:text-white'
                      )}
                    >
                      {option.label}

                      {activeFilter.toLowerCase().includes(option.label.toLowerCase()) && (
                        <FiCheck className="text-white" />
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
