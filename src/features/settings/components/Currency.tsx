'use client';

import { cn } from '@/lib/utils';
import { useUser } from '@/providers/UserProvider';
import { useEffect, useState } from 'react';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/constants/queryKeys';
import { useToast } from '@/hooks/use-toast';
import { useUpdatePreferences } from '../hooks/useSettings';

interface Option {
  label: Currency;
  description: string;
}

const options: Option[] = [
  {
    label: 'USD',
    description: 'United State Dollar',
  },
  {
    label: 'NGN',
    description: 'Nigerian Naira',
  },
];

export default function Currency() {
  const [isSelected, setIsSelected] = useState<Currency | null>(null);
  const { user } = useUser();
  const { mutate: updatePreferences, isPending: isUpdatingPreferences } = useUpdatePreferences();
  const { alertApiError } = useHandleApiError();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (user) {
      const { currency } = user.user.preferences;
      setIsSelected(currency);
    }
  }, [user]);

  const handleUpdatePreferences = (currency: Currency) => {
    if (!user) return;
    setIsSelected(currency);

    updatePreferences(
      {
        ...user.user.preferences,
        currency,
      },

      {
        onSuccess() {
          toast({ title: `${currency} selected as default currency` });
          queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.getUser] });
        },
        onError(error) {
          alertApiError(error);
          setIsSelected(user.user.preferences.currency);
        },
      }
    );
  };

  return (
    <div>
      <h4 className="text-sm font-bold">Currency</h4>
      <div className="mt-2.5 grid gap-2.5">
        {options.map((option) => (
          <button
            type="button"
            key={option.label}
            disabled={isUpdatingPreferences}
            className={cn(
              'primary-border relative flex items-center justify-between rounded-[0.625rem] border p-2.5 disabled:cursor-progress',
              isSelected === option.label
                ? 'bg-tertiary-light-blue dark:bg-[rgba(135,190,255,0.12)]'
                : 'hover:bg-primary-blue/10 dark:hover:bg-primary-blue/50'
            )}
            onClick={() => handleUpdatePreferences(option.label)}
          >
            <div>
              <p className="text-left text-sm">{option.label}</p>
              <p className="text-xs leading-8 text-grey-3">{option.description}</p>
            </div>
            <div className="size-6 rounded-full border border-grey-3 p-1">
              {isSelected === option.label && (
                <div className="h-full w-full rounded-full bg-primary-blue dark:bg-primary-sky" />
              )}
            </div>
            {isUpdatingPreferences && isSelected === option.label && (
              <span className="text-10 absolute bottom-2 right-2 text-grey-3 dark:text-primary-sky">
                Updating currency preference...
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
