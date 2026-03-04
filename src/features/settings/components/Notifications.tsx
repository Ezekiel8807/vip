'use client';

import { cn } from '@/lib/utils';
import { useUser } from '@/providers/UserProvider';
import { ComponentProps, useEffect, useState } from 'react';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { useToast } from '@/hooks/use-toast';
import { useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/constants/queryKeys';
import capitalizeFirst from '@/lib/helpers/capitalizeFirst';
import { useUpdatePreferences } from '../hooks/useSettings';

type NotificationType = keyof User['preferences']['notification'];

interface ToggleButtonProps extends ComponentProps<'button'> {
  onClick: () => void;
  isToggled: boolean;
}

interface Option {
  label: string;
  description: string;
  type: NotificationType;
}

const options: Option[] = [
  {
    label: 'In-App Messages',
    description: 'Updates and promotions',
    type: 'inAppMessages',
  },
  {
    label: 'Trade Notification',
    description: 'Transactions, Updates, Messages',
    type: 'tradeNotification',
  },
  {
    label: 'Email Transaction Notifications',
    description: 'Alerts, Messages, System settings',
    type: 'emailTransaction',
  },
];

function ToggleButton({ isToggled, onClick, ...props }: ToggleButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'relative h-5 w-6 shrink-0 rounded-[5px] transition-all duration-300 disabled:cursor-progress',
        isToggled ? 'bg-primary-blue dark:bg-primary-sky' : 'bg-grey-2 dark:bg-grey-3'
      )}
      // eslint-disable-next-line react/jsx-props-no-spreading
      {...props}
    >
      <div
        className={cn(
          'absolute top-1/2 size-[10px] -translate-y-1/2 rounded-sm bg-white transition-all duration-300 dark:bg-black',
          !isToggled ? 'left-1' : 'left-[calc(100%-14px)]'
        )}
      />
      <span className="sr-only">{isToggled ? 'Toggle Off' : 'Toggle On'}</span>
    </button>
  );
}

function NotificationOptionCard({ description, label, type }: Option) {
  const [isToggled, setIsToggled] = useState<boolean>(false);
  const { user } = useUser();
  const { mutate: updatePreferences, isPending: isUpdatingPreferences } = useUpdatePreferences();
  const { alertApiError } = useHandleApiError();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (user) {
      setIsToggled(user.user.preferences.notification[type]);
    }
  }, [type, user]);

  const handleUpdatePreferences = () => {
    if (!user) return;
    setIsToggled(!isToggled);
    updatePreferences(
      {
        ...user.user.preferences,
        notification: {
          ...user.user.preferences.notification,
          [type]: !user.user.preferences.notification[type],
        },
      },

      {
        onSuccess() {
          queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.getUser] });
          toast({
            title: `${capitalizeFirst(label)} turned ${user.user.preferences.notification[type] === true ? 'off' : 'on'}`,
          });
        },
        onError(error) {
          setIsToggled(user.user.preferences.notification[type]);
          alertApiError(error);
        },
      }
    );
  };
  return (
    <div
      className={cn(
        'primary-border relative flex items-center justify-between rounded-[0.625rem] border p-2.5'
      )}
    >
      <div>
        <p className="text-left text-sm">{label}</p>
        <p className="text-xs leading-8 text-grey-3">{description}</p>
      </div>
      <ToggleButton
        isToggled={isToggled}
        onClick={handleUpdatePreferences}
        disabled={isUpdatingPreferences || !user}
      />

      {isUpdatingPreferences && (
        <span className="text-10 absolute bottom-2 right-2 text-grey-3 dark:text-primary-sky">
          Updating {label.toLowerCase()} preference...
        </span>
      )}
    </div>
  );
}

export default function Notifications() {
  return (
    <div>
      <h4 className="text-sm font-bold">Notifications</h4>
      <div className="mt-2.5 grid gap-2.5">
        {options.map(({ label, description, type }) => (
          <NotificationOptionCard key={type} label={label} description={description} type={type} />
        ))}
      </div>
    </div>
  );
}
