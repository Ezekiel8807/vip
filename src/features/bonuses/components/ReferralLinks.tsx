'use client';

import { ReactElement, useMemo, useState } from 'react';
import { Copy } from 'lucide-react';
import { FaFacebookF, FaTelegram } from 'react-icons/fa';
import { FaSquareInstagram } from 'react-icons/fa6';
import { IoMdMail, IoLogoWhatsapp, IoIosMore } from 'react-icons/io';
import { RiTwitterXFill } from 'react-icons/ri';
import { useUser } from '@/providers/UserProvider';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { PATHS } from '@/constants/paths';

interface ShareList {
  label: string;
  icon: ReactElement;
  href: string;
  color: string;
}

export default function ReferralLinks() {
  const [showMore, setShowMore] = useState<boolean>(false);
  const { user } = useUser();
  const referralCode = user?.user.userprofile.username || '';
  const referralLink = useMemo(() => PATHS.createAccountWithReferral(referralCode), [referralCode]);
  const encodedReferralLink = useMemo(() => encodeURIComponent(referralLink), [referralLink]);
  const { toast } = useToast();

  const TEXT = useMemo(
    () =>
      `Hey! Sign up using my referral code on Bpayex ${PATHS.createAccountWithReferral(referralCode)}`,
    [referralCode]
  );

  const shareList: ShareList[] = useMemo(
    () => [
      {
        label: 'WhatsApp',
        icon: <IoLogoWhatsapp />,
        href: `https://api.whatsapp.com/send?url=${encodedReferralLink}&text=${TEXT}`,
        color: '#25D366',
      },
      {
        label: 'Facebook',
        icon: <FaFacebookF />,
        href: `https://www.facebook.com/sharer/sharer.php?u=${encodedReferralLink}&quote=${TEXT}`,
        color: '#5890FF',
      },
      {
        label: 'Telegram',
        icon: <FaTelegram />,
        href: `https://t.me/share/url?url=${encodedReferralLink}&text=${TEXT}`,
        color: '#229ED9',
      },
      {
        label: 'Instagram',
        icon: <FaSquareInstagram />,
        href: `https://www.instagram.com/?url=${encodedReferralLink}&text=${TEXT}`,
        color: '#E4405F',
      },
      {
        label: 'Twitter',
        icon: <RiTwitterXFill />,
        href: `https://twitter.com/intent/tweet?url=${encodedReferralLink}&text=${TEXT}`,
        color: '#1DA1F2',
      },
      {
        label: 'Mail',
        icon: <IoMdMail />,
        href: `mailto:?subject=Bonus Referral Link&body=${TEXT} ${encodedReferralLink}`,
        color: '#C2C4CF',
      },
    ],
    [TEXT, encodedReferralLink]
  );

  const handeCopy = (value: string) => {
    window.navigator.clipboard.writeText(value);
    toast({ title: 'Copied!' });
  };
  return (
    <div className="flex flex-col gap-2 md:flex-row md:gap-16">
      <div className="flex-1 space-y-5 truncate">
        <div className="truncate">
          <p className="text-xs leading-6 text-white md:text-black md:dark:text-white">
            Refer Link
          </p>
          <div
            className="rounded-5 flex items-center justify-between gap-2.5 truncate bg-[rgba(255,255,255,0.10)] px-4 py-2.5 md:bg-white md:dark:bg-[#2E2E2E]"
            onClick={() => handeCopy(referralLink)}
            role="button"
            onKeyDown={() => {}}
            tabIndex={0}
          >
            <span className="truncate font-bold text-white md:text-black md:dark:text-white">
              {referralLink}
            </span>
            <div className="flex items-center gap-2.5">
              <span className="text-primary-sky">Copy</span>
              <Copy size={16} className="text-white md:text-[#A5A5A5]" />
            </div>
          </div>
        </div>
        <div>
          <p className="text-xs leading-6 text-white md:text-black md:dark:text-white">
            Share via:
          </p>
          <div className="grid grid-cols-4 gap-1">
            {shareList.slice(0, !showMore ? 3 : shareList.length).map((item) => (
              <Link
                href={item.href}
                key={item.label}
                target="_blank"
                className="flex h-20 shrink-0 flex-col items-center justify-center rounded-[4px] bg-[rgba(59,89,152,0.10)] px-3.5 py-1 hover:bg-[rgba(59,89,152,0.15)] dark:hover:bg-[rgba(59,89,152,0.70)]"
              >
                <div style={{ color: item.color }} className="text-[2rem]">
                  {item.icon}
                </div>
                <p className="text-sm leading-6 text-primary-sky">{item.label}</p>
              </Link>
            ))}
            {!showMore && (
              <button
                type="button"
                onClick={() => setShowMore(true)}
                className="flex w-20 shrink-0 flex-col items-center justify-center rounded-[4px] bg-[rgba(59,89,152,0.10)] px-3.5 py-1 hover:bg-[rgba(59,89,152,0.15)] dark:hover:bg-[rgba(59,89,152,0.70)]"
              >
                <div className="text-[2rem] text-[#C2C4CF]">
                  <IoIosMore />
                </div>
                <p className="text-sm leading-6 text-primary-sky">More</p>
              </button>
            )}
          </div>
        </div>
      </div>
      <div className="flex-1 truncate">
        <p className="text-xs leading-6 text-white md:text-black md:dark:text-white">Refer Code</p>
        <div
          onClick={() => handeCopy(referralCode)}
          role="button"
          onKeyDown={() => {}}
          tabIndex={0}
          className="rounded-5 flex items-center justify-between gap-2.5 bg-[rgba(255,255,255,0.10)] px-4 py-2.5 md:bg-white md:dark:bg-[#2E2E2E]"
        >
          <span className="truncate font-bold text-white md:text-black md:dark:text-white">
            {referralCode}
          </span>
          <div className="flex items-center gap-2.5">
            <span className="text-primary-sky">Copy</span>
            <Copy size={16} className="text-white md:text-[#A5A5A5]" />
          </div>
        </div>
      </div>
    </div>
  );
}
