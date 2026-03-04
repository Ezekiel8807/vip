'use client';

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { SVGProps } from 'react';
import ChangePasswordIcon from '@/public/images/change-password.svg';
import TwoFaIcon from '@/public/images/2fa.svg';
import DeleteAccountIcon from '@/public/images/delete-account.svg';
import ChangePinIcon from '@/public/images/change-pin.svg';
import { PATHS } from '@/constants/paths';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

interface NavLink {
  label: string;
  description?: string;
  href: string;
  icon: React.FC<SVGProps<SVGElement>>;
}

const navLinks: NavLink[] = [
  {
    label: 'Change password',
    icon: ChangePasswordIcon,
    href: PATHS.changePassword,
  },
  {
    label: '2 Factor Authentication',
    description: 'Secure your account always',
    icon: TwoFaIcon,

    href: PATHS.twoFaAuthentication,
  },
  {
    label: 'Change Transaction PIN',
    description: 'Set default PIN',
    icon: ChangePinIcon,
    href: PATHS.changePin,
  },
  {
    label: 'Delete Account',
    icon: DeleteAccountIcon,
    href: PATHS.deleteAccount,
  },
];

export default function SecurityOptions({ className }: { className?: string }) {
  const pathname = usePathname();

  return (
    <div
      className={cn(
        'h-fit w-full space-y-4 rounded-xl bg-white dark:bg-[#121212] sm:max-w-[25.313rem] sm:p-6 sm:dark:bg-[#080808]',
        className
      )}
    >
      <div className="space-y-2.5">
        {navLinks.map((nav) => {
          const isDelete = nav.href === PATHS.deleteAccount;
          const isActive = pathname === nav.href;
          return (
            <Link
              href={nav.href}
              key={nav.label}
              className={cn(
                'primary-border rounded-10 group flex items-center justify-between border p-2.5 transition-colors duration-300',
                isActive && 'bg-[rgba(135,190,255,0.12)]',
                !isActive &&
                  !isDelete &&
                  'group hover:bg-primary-blue/10 dark:hover:bg-primary-blue/50',
                isDelete && 'hover:bg-tertiary-red'
              )}
            >
              <div className="flex items-center gap-2">
                <div
                  className={cn(
                    'grid size-8 place-content-center rounded-[0.375rem]',
                    isDelete ? 'bg-[rgba(235,67,53,0.10)]' : 'bg-[rgba(0,50,109,0.10)]'
                  )}
                >
                  <nav.icon
                    className={cn(
                      isDelete &&
                        'text-[#EB4335] transition-colors duration-300 group-hover:text-white'
                    )}
                  />
                </div>
                <div>
                  <p
                    className={cn(
                      'text-left text-sm font-semibold',
                      isDelete &&
                        'text-[#EB4335] transition-colors duration-300 group-hover:text-white'
                    )}
                  >
                    {nav.label}
                  </p>
                  {nav.description && <p className="text-xs text-grey-3">{nav.description}</p>}
                </div>
              </div>
              <ChevronRight
                className={cn(
                  'text-grey-3',
                  isDelete && 'transition-colors duration-300 group-hover:text-white'
                )}
              />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
