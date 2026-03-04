import Link from 'next/link';
import Image from 'next/image';

const SwapExBanner = () => {
  return (
    <div className="relative flex h-auto w-full items-center overflow-hidden rounded-2xl border border-gray-200/50 bg-[linear-gradient(130deg,#f5f5f7_28%,#ffffff_28.1%)] p-4">
      <div className="z-10 flex w-60 flex-col justify-center max-sm:w-40">
        <div className="mb-2 flex items-center gap-1">
          <h2 className="text-lg font-semibold text-[#0B2558]">
            Swap<span className="text-[#EAD544]">EX</span>
          </h2>
        </div>

        {/* Main Headline */}
        <p className="mb-4 text-xs text-slate-900">
          Instantly Swap Cryptocurrency directly from your non-custodial wallet across multiple
          blockchains
        </p>

        {/* CTA Button */}
        <div>
          <Link
            href="https://bpayex.com"
            target="_blank"
            className="rounded-md border border-[#0B2558] p-1 text-sm font-medium text-[#0B2558] transition-colors duration-300 hover:bg-[#0B2558] hover:text-white"
          >
            Get Started
          </Link>
        </div>
      </div>

      {/* Right Side: Image Placeholder */}
      <div className="absolute bottom-0 right-1 max-sm:w-[24%] sm:w-[20%] md:w-[28%] lg:w-[37%]">
        <Image
          src="/images/swapex-banner-image.svg"
          alt="Happy user swapping crypto"
          width={200}
          height={200}
          className="object-contain"
          priority
        />
      </div>
    </div>
  );
};

export default SwapExBanner;
