'use client';

import { cn } from '@/lib/utils';
import { useUser } from '@/providers/UserProvider';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/constants/queryKeys';
import { useUpdatePreferences } from '../hooks/useSettings';

interface Option {
  label: string;
  value: UserTheme;
}

const options: Option[] = [
  { label: 'Light Mode', value: 'light' },
  { label: 'Dark Mode', value: 'dark' },
  { label: 'System Setting', value: 'system' },
];

export default function ThemeMode() {
  const [isSelected, setIsSelected] = useState<UserTheme>();
  const { setTheme } = useTheme();
  const { user } = useUser();
  const { mutate: updatePreferences, isPending: isUpdatingPreferences } = useUpdatePreferences();
  const { alertApiError } = useHandleApiError();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (user) {
      const { theme } = user.user.preferences;
      setIsSelected(theme);
    }
  }, [user]);

  const handleUpdatePreferences = (theme: UserTheme) => {
    if (!user) return;

    updatePreferences(
      {
        ...user.user.preferences,
        theme,
      },

      {
        onSuccess() {
          queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.getUser] });
        },
        onError(error) {
          alertApiError(error);
          setTheme(user.user.preferences.theme);
        },
      }
    );
  };

  return (
    <div>
      <h4 className="text-sm font-bold">Theme Mode</h4>
      <div className="mt-2.5 grid gap-2.5">
        {options.map((option) => (
          <button
            type="button"
            key={option.value}
            disabled={isUpdatingPreferences}
            className={cn(
              'primary-border relative flex items-center justify-between rounded-[0.625rem] border p-2.5 disabled:cursor-progress',
              isSelected === option.value
                ? 'bg-tertiary-light-blue dark:bg-[rgba(135,190,255,0.12)]'
                : 'hover:bg-primary-blue/10 dark:hover:bg-primary-blue/50'
            )}
            onClick={() => {
              handleUpdatePreferences(option.value);
              setIsSelected(option.value);
              setTheme(option.value);
            }}
          >
            <p className="text-sm">{option.label}</p>

            <div className="size-6 rounded-full border border-grey-3 p-1">
              {isSelected === option.value && (
                <div className="h-full w-full rounded-full bg-primary-blue dark:bg-primary-sky" />
              )}
            </div>

            {isUpdatingPreferences && isSelected === option.value && (
              <span className="text-10 absolute right-10 top-1/2 -translate-y-1/2 text-grey-3 dark:text-primary-sky">
                Updating preferences...
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
