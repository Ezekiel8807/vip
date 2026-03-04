'use client';

import EmptyStateBg from '@/public/images/empty-state-bg.svg';
import Link from 'next/link';

export default function LiquidityProvisionSection() {
    return (
        <div className="flex-1 px-6 pt-12 pb-28 text-center">

            <div className="flex flex-col items-center">
                <div className="bg-gray-100 rounded-full flex items-center justify-center mb-6">
                    <EmptyStateBg />
                </div>

                <h3 className="text-base font-semibold text-gray-700">
                    No Provision Yet
                </h3>

                <p className="text-sm text-gray-500 mt-2 max-w-xs">
                    Get started by initiating your first liquidity provision
                </p>

                {/* Desktop CTA */}
                <div className="hidden md:block px-2 py-6">
                    <Link href="/vip/setup-provision">
                        <button className="w-[200px] bg-[#0f3a70] text-white py-4 rounded-full text-sm font-semibold shadow-lg active:scale-95 transition">
                            Initiate Provision
                        </button>
                    </Link>
                </div>
            </div>

            {/* Mobile CTA */}
            <div className="md:hidden fixed bottom-6 left-0 right-0 px-6">
                <Link href="/vip/setup-provision">
                    <button className="w-full bg-[#0f3a70] text-white py-4 rounded-full text-sm font-semibold shadow-lg active:scale-95 transition">
                        Initiate Provision
                    </button>
                </Link>
            </div>
        </div>
    );
}