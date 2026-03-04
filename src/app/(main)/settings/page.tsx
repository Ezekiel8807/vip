import SectionTitle from '@/components/SectionHeader';
import { SVGProps } from 'react';
import Lock from '@/public/images/safety-and-lock.svg';
import IdCard from '@/public/images/id-card.svg';
import SettingsIcon from '@/public/images/essentials-settings.svg';
import Bank from '@/public/images/bank.svg';
import InformationCirlce from '@/public/images/information-circle.svg';
import Headset from '@/public/images/headset.svg';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { PATHS } from '@/constants/paths';
import AccountInformation from '@/features/settings/components/AccountInformation';
import Container from '@/components/Container';
import SignOutButton from '@/features/settings/components/SignoutButton';
import RateBpayex from '@/features/settings/components/RateBpayex';

interface SettingsList {
  internalNavigation: {
    label: string;
    description: string;
    href: string;
    icon: React.FC<SVGProps<SVGElement>>;
  }[];
  externalNavigation: { label: string; href: string; icon: React.FC<SVGProps<SVGElement>> }[];
}
const settingsList: SettingsList = {
  internalNavigation: [
    {
      label: 'Security Settings',
      description: 'Set your password, PIN, 2FA and delete account',
      icon: Lock,
      href: PATHS.security,
    },
    {
      label: 'KYC Verification',
      description: 'Upgrade account',
      icon: IdCard,
      href: PATHS.kycVerification.index,
    },
    {
      label: 'Preferences',
      description: 'Manage theme and currency',
      icon: SettingsIcon,
      href: PATHS.preferences,
    },
    {
      label: 'Bank Details',
      description: 'Update bank details for payouts',
      icon: Bank,
      href: PATHS.banksDetails,
    },
  ],
  externalNavigation: [
    {
      label: 'About Bpayex',
      icon: InformationCirlce,
      href: PATHS.aboutBpayex,
    },
    {
      label: 'Contact Support',
      icon: Headset,
      href: PATHS.contactSupport,
    },
  ],
};

export default function Settings() {
  return (
    <Container className="px-0 sm:bg-white lg:bg-[#f4f4f4] lg:px-6">
      <SectionTitle title="Settings" className="hidden lg:block" />
      <div className="lg:rounded-10 bg-white dark:bg-[#0A0A0A] lg:mt-8 lg:max-w-[25.313rem]">
        <div className="rounded-b-3xl bg-black px-6 pt-6 lg:bg-transparent lg:px-0 lg:pt-0">
          <SectionTitle title="Settings" showBackButton className="mt-0 text-white lg:hidden" />
          <AccountInformation />
        </div>
        <div className="w-full space-y-4 rounded-xl bg-white p-6 dark:bg-[#0A0A0A]">
          <div className="space-y-2.5">
            {settingsList.internalNavigation.map((nav) => (
              <Link
                href={nav.href}
                key={nav.label}
                className="primary-border rounded-10 flex items-center justify-between border p-2.5 transition-colors duration-300 hover:bg-primary-blue/10 dark:hover:bg-primary-blue/40"
              >
                <div className="flex items-center gap-2">
                  <div className="grid size-8 place-content-center rounded-[0.375rem] bg-[rgba(0,50,109,0.10)]">
                    <nav.icon />
                  </div>
                  <div>
                    <p className="text-left text-sm font-semibold">{nav.label}</p>
                    <p className="text-gray-3 text-xs">{nav.description}</p>
                  </div>
                </div>
                <ChevronRight className="text-grey-3" />
              </Link>
            ))}
          </div>
          <div className="rounded-10 space-y-2.5 bg-[#EBF4FF] py-5 dark:bg-[#0F1626]">
            {settingsList.externalNavigation.map((nav) => (
              <Link
                href={nav.href}
                key={nav.label}
                target={nav.href.startsWith('https://') ? '_blank' : undefined}
                className="rounded-10 flex items-center justify-between p-2.5 hover:bg-primary-blue/10 dark:hover:bg-primary-blue/40"
              >
                <div className="flex items-center gap-2">
                  <div className="grid size-8 place-content-center rounded-[0.375rem] bg-[rgba(0,50,109,0.10)]">
                    <nav.icon />
                  </div>
                  <p className="text-sm font-semibold">{nav.label}</p>
                </div>
                <ChevronRight className="text-grey-3" />
              </Link>
            ))}
            <RateBpayex />
          </div>
          <SignOutButton />
        </div>
      </div>
    </Container>
  );
}
