'use client';

import { useMemo } from 'react';
import { cn } from '@/lib/utils';
import { PATHS } from '@/constants/paths';
import { useParams, usePathname } from 'next/navigation';
import Passcode from '@/public/images/passcode.svg';
import User from '@/public/images/user.svg';
import Stars from '@/public/images/stars.svg';

interface IStepper {
  header: string;
  description: string;
  logo: typeof User;
  isActive: boolean;
}

const loginStepperList: IStepper[] = [
  {
    header: 'Access your Account',
    description: 'Access your Account',
    logo: User,
    isActive: true,
  },
  {
    header: 'Start trading and earn a bonus',
    description: 'Begin trading your crypto and earn bonuses with each transaction.',
    logo: Stars,
    isActive: true,
  },
];

export default function Stepper() {
  const pathname = usePathname();
  const { referralCode } = useParams<{ referralCode: string }>();

  const signUpStepperList = useMemo<IStepper[]>(
    () => [
      {
        header: 'Quick Sign up',
        description: 'Sign up by providing the necessary details.',
        logo: User,
        isActive: [PATHS.createAccount, PATHS.joinBonuspay(referralCode)].includes(pathname),
      },
      {
        header: 'Verify your account',
        description: 'Verify your account to level 1 by validating OTP code sent to your email.',
        logo: Passcode,
        isActive: [PATHS.VERIFY_EMAIL].includes(pathname),
      },
      {
        header: 'Start trading and earn a bonus',
        description: 'Begin trading your crypto and earn bonuses with each transaction.',
        logo: Stars,
        isActive: ![
          PATHS.createAccount,
          PATHS.joinBonuspay(referralCode),
          PATHS.VERIFY_EMAIL,
        ].includes(pathname),
      },
    ],
    [pathname, referralCode]
  );

  const isLoginRoute = useMemo(
    () =>
      [
        PATHS.login,
        PATHS.emailTwoFa(''),
        PATHS.googleAuthenticatorTwoFa(''),
        PATHS.forgotPassword,
        PATHS.resetPassword,
      ].some((route) => route.includes(pathname)),
    [pathname]
  );

  return (
    <div className="mt-16">
      {(isLoginRoute ? loginStepperList : signUpStepperList).map((stepper, index, arr) => (
        <div
          key={stepper.header}
          className={cn('relative flex gap-4', {
            'opacity-40': !stepper.isActive,
          })}
        >
          <div className="flex flex-col items-center">
            <div className="grid size-12 place-content-center rounded-[10px] bg-white">
              <stepper.logo className="size-6" />
            </div>
            {index !== arr.length - 1 && <div className="my-1 h-full w-0.5 flex-1 bg-white" />}
          </div>
          <div className="pb-8">
            <h2 className="font-semibold leading-6 text-white">{stepper.header}</h2>
            <p className="font-light leading-6 text-white">{stepper.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
