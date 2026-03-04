'use client';

import { IoLogoGooglePlaystore } from 'react-icons/io5';
import { FaApple } from 'react-icons/fa';
import Link from 'next/link';
import { PATHS } from '@/constants/paths';
import AndriodIcon from '@/images/andriod.svg';
import { useToast } from '@/hooks/use-toast';

export default function DownloadApp() {
  const { toast } = useToast();

  return (
    <div className="mx-auto w-full overflow-hidden">
      <div
        style={{
          background:
            'linear-gradient(90deg, #FADFF4 0.14%, #E0E8FF 28.42%, #EAF7DD 62.39%, #FDE6D9 99.81%)',
        }}
        className="rounded-10 min-[26.5625rem]:flex-row min-[26.5625rem]:items-center flex flex-col justify-between gap-2 p-3 dark:text-black"
      >
        <p className="whitespace-nowrap text-left text-sm font-medium">Available on</p>
        <div className="flex w-full justify-end gap-2">
          <Link
            href={PATHS.downloadAppOnAppStore}
            className="min-[26.5625rem]:max-w-[91px] flex w-full flex-1 items-center justify-center bg-white py-3 transition-colors duration-500 hover:bg-primary-blue hover:text-white"
          >
            <div className="relative">
              <div className="flex items-center gap-1 pb-4">
                <FaApple />
                <h4 className="text-[10px]">App Store</h4>
              </div>
              <span className="absolute right-0 top-5 text-[8px] text-[#EB4335]">Coming Soon</span>
            </div>
          </Link>
          <Link
            href={PATHS.downloadApk}
            className="min-[26.5625rem]:max-w-[91px] group flex w-full flex-1 items-center justify-center gap-1 bg-white py-3 transition-colors duration-500 hover:bg-primary-blue hover:text-white"
          >
            <div className="relative">
              <div className="flex items-center gap-1 pb-4">
                <AndriodIcon />
                <h4 className="text-[10px]">Android APK</h4>
              </div>
              <span className="absolute right-0 top-5 text-[8px] text-[#EB4335]">Coming Soon</span>
            </div>
            {/* <AndriodIcon className="transition-colors duration-500 group-hover:fill-white" />
            <span className="text-[10px]">Android APK</span> */}
          </Link>
          <button
            type="button"
            className="min-[26.5625rem]:max-w-[91px] relative flex w-full flex-1 items-center justify-center gap-1 bg-white py-3 transition-colors duration-500 hover:bg-primary-blue hover:text-white"
            onClick={() =>
              toast({
                title: 'Coming Soon!',
                description: 'This feature is coming soon.',
              })
            }
          >
            {/* <IoLogoGooglePlaystore />
            <span className="text-[10px]">Google Play</span>
            <span className="absolute -top-1 right-0 h-3 rounded-2xl bg-[#EB4335] px-0.5 py-[.1062rem] text-[.325rem] text-white">
              <p>Coming Soon!</p>
            </span> */}

            <div className="relative">
              <div className="flex items-center gap-1 pb-4">
                <IoLogoGooglePlaystore />
                <h4 className="text-[10px]">Google Play</h4>
              </div>
              <span className="absolute right-0 top-5 text-[8px] text-[#EB4335]">Coming Soon</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
