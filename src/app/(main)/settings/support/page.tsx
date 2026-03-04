import React, { ReactElement } from 'react';
import SectionHeader from '@/components/SectionHeader';
import { FaPhone, FaXTwitter } from 'react-icons/fa6';
import { FaFacebook, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { MdOutlineMailOutline } from 'react-icons/md';
import { PATHS } from '@/constants/paths';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import Container from '@/components/Container';

interface SupportOption {
  label: string;
  description: string;
  icon: ReactElement;
  href: string;
}

interface Social {
  title: string;
  href: string;
  icon: ReactElement;
}

const supportOptions: SupportOption[] = [
  {
    label: 'Whatsapp',
    description: 'Send a message on Whatsapp',
    icon: <FaWhatsapp className="text-tertiary-green" />,
    href: PATHS.sendMessageOnWhatsApp,
  },
  {
    label: 'Live Call',
    description: '+234 902 639 1686',
    icon: <FaPhone className="text-primary-blue" />,
    href: PATHS.callSupport,
  },
  {
    label: 'Email',
    description: 'support@bpayex.com',
    icon: <MdOutlineMailOutline className="text-primary-blue" />,
    href: PATHS.emailSupport,
  },
];

const socials: Social[] = [
  {
    title: 'Facebook',
    icon: <FaFacebook />,
    href: PATHS.facebook,
  },
  {
    title: 'Instagram',
    icon: <FaInstagram />,
    href: PATHS.instagram,
  },
  {
    title: 'X',
    icon: <FaXTwitter />,
    href: PATHS.twitter,
  },
];

export default function page() {
  return (
    <Container>
      <SectionHeader title="Support" />

      <div className="rounded-xl bg-white pt-6 sm:mt-8 sm:max-w-[34.875rem] sm:p-6">
        <p className="text-sm">Reach out to us for any complaint encountered</p>
        <div className="mt-8 space-y-5">
          {supportOptions.map((option) => (
            <Link
              key={option.href}
              href={option.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-10 primary-border flex items-center justify-between border bg-off-white px-4 py-5 hover:bg-tertiary-light-blue/50"
            >
              <div className="space-y-3.5">
                <div className="flex items-center gap-2">
                  <span className="shrink-0">{option.icon}</span>
                  <span className="shrink-0 text-sm font-medium leading-tight">{option.label}</span>
                </div>
                <p className="text-[0.813rem] text-grey-3">{option.description}</p>
              </div>
              <ChevronRight size={24} className="text-grey-3" />
            </Link>
          ))}
        </div>
        <div className="mt-8">
          <div className="text-sm font-medium">Social Media</div>
          <div className="mt-2 text-xs text-grey-3">
            Follow Bpayex customer service through our social channels
          </div>
          <div className="mt-6 flex gap-6">
            {socials.map((social) => (
              <Link
                href={social.href}
                key={social.href}
                target="_blank"
                rel="noopener noreferrer"
                title={social.title}
                className="grid size-10 place-content-center rounded-xl bg-tertiary-light-blue text-2xl text-primary-blue transition-colors duration-300 hover:bg-primary-blue hover:text-tertiary-light-blue"
              >
                {social.icon}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </Container>
  );
}
