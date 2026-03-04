import React, { SVGProps } from 'react';
import Container from '@/components/Container';
import SectionHeader from '@/components/SectionHeader';
import { ChevronRight } from 'lucide-react';
import { PATHS } from '@/constants/paths';
import Book from '@/public/images/book.svg';
import Document from '@/public/images/document.svg';
import Global from '@/public/images/global.svg';
import Link from 'next/link';

interface AboutList {
  label: string;
  href: string;
  icon: React.FC<SVGProps<SVGElement>>;
}
const aboutList: AboutList[] = [
  {
    label: 'Terms of Service',
    icon: Book,
    href: PATHS.termsOfService,
  },
  {
    label: 'Privacy Policy',
    icon: Document,
    href: PATHS.privacyPolicy,
  },
  {
    label: 'Check Out Our Website',
    icon: Global,
    href: PATHS.website,
  },
];

export default function page() {
  return (
    <Container>
      <SectionHeader
        title="About Bpayex"
        showBackButton
        description="Who are we? Get to know us!"
      />
      <div className="mt-8 w-full max-w-[21.375rem] space-y-2.5">
        {aboutList.map((nav) => (
          <Link
            href={nav.href}
            key={nav.label}
            className="primary-border rounded-10 flex items-center justify-between border p-2.5 transition-colors duration-300 hover:bg-primary-blue/10 dark:hover:bg-primary-blue/40"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="flex items-center gap-2">
              <div className="grid size-8 place-content-center rounded-[0.375rem] bg-[rgba(0,50,109,0.10)]">
                <nav.icon />
              </div>
              <p className="text-left text-sm font-semibold">{nav.label}</p>
            </div>
            <ChevronRight className="text-grey-3" />
          </Link>
        ))}
      </div>
    </Container>
  );
}
