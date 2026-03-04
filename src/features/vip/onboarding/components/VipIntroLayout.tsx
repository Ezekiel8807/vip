'use client';

import Image from 'next/image';
import React, { Suspense } from 'react';

export default function VipIntroLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="h-[100dvh] overflow-hidden bg-[#F3F4F6] flex">

            {/* LEFT SECTION (Hidden on Mobile) */}
            <div className="hidden lg:flex relative w-1/2 
                      bg-[url('/images/vip/landing_bg.svg')] bg-cover bg-center
                      rounded-r-[20px]
                      flex-col 
                      px-16 py-8">

                {/* Header / Logo Area */}
                <div className="relative z-30 w-full flex items-center justify-between md:justify-start">

                    <div className="flex items-center absolute mt-20 md:mt-0 left-1/2 -translate-x-1/2 md:static md:translate-x-0">
                        <Image
                            src="/images/vip/logo.svg"
                            alt="Bpayex Logo"
                            width={140}
                            height={50}
                            className="h-8 md:h-10 w-auto"
                        />
                    </div>
                </div>

                {/* Image */}
                <div className="flex-1 min-h-0 flex items-center justify-center">
                    <Image
                        src="/images/vip/vip-card.svg"
                        alt="VIP Cards"
                        width={800}
                        height={800}
                        className="max-h-[60vh] w-auto object-contain"
                        priority
                    />
                </div>

                <Image
                    src="/images/vip/landing_downcard.svg"
                    alt="VIP Cards"
                    width={800}
                    height={800}
                    className="max-h-[70vh] w-auto object-contain"
                    priority
                />
            </div>

            <Suspense>{children}</Suspense>
        </div>
    );
}
