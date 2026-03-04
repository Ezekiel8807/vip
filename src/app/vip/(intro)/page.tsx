"use client"
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/providers/UserProvider';
import { useEffect } from 'react';

export default function VipIntro() {
    const router = useRouter();
    const { user, isUserLoading } = useUser();

    useEffect(() => {
        // If user is already a VIP (Tier 3), redirect to dashboard
        if (!isUserLoading && user?.user?.customerLevel === 3) {
            router.push('/vip/dashboard');
        }
    }, [user, isUserLoading, router]);

    // Show blank while checking/loading to prevent flash
    if (isUserLoading || (user?.user?.customerLevel === 3)) {
        return <div className="min-h-screen bg-white" />;
    }

    return (
        <>
            {/* RIGHT SECTION - DESKTOP */}
            <div className="hidden md:block w-full lg:w-1/2 flex flex-col px-8 lg:px-20 py-10 lg:py-16 overflow-y-auto">

                <div
                    onClick={() => router.back()}
                    className="flex items-center gap-2 text-gray-700 cursor-pointer mb-8 shrink-0"
                >
                    <ArrowLeft size={18} />
                    <span className="font-medium">Back</span>
                </div>

                <div className="w-full max-w-2xl mt-[20%]"></div>

                <div className="flex max-w-md w-full text-center flex flex-col items-center flex-grow md:justify-center">

                    {/* Label Badge */}
                    <div className="inline-flex items-center gap-2 bg-gradient-to-b from-[#F3D186] via-[#D4AF37] to-[#8C6B1C] text-[#2C1B00] px-6 py-2 rounded-full text-[11px] font-[600] uppercase tracking-[0.2em] mb-5 mx-auto border border-[#D4AF37]/40 backdrop-blur-md shrink-0">
                        VIP Liquidity Access
                    </div>

                    {/* Headline */}
                    <h1 className="text-[32px] font-[900] text-[#111827] leading-[1.05] mb-6 tracking-tight shrink-0">
                        Welcome to the
                        <span className="bg-gradient-to-b from-[#F3D186] via-[#D4AF37] to-[#8C6B1C] bg-clip-text text-transparent italic px-1 drop-shadow-sm">
                            VIP
                        </span>
                        <br />
                        Section!
                    </h1>

                    {/* Description */}
                    <p className="text-sm font-small text-black leading-relaxed mb-6 max-w-sm shrink-0">
                        Exclusive access for Tier 3 members to provide liquidity and support platform operations.
                    </p>

                    {/* Call to Action */}
                    <Link href="/vip/terms" className="w-full">
                        <button className="w-full bg-[#00346E] hover:bg-[#002855] text-white py-3 rounded-full font-bold text-base shadow-[0_15px_30px_rgba(0,52,110,0.3)] transition-all active:scale-[0.98]">
                            Start Liquidity Provision
                        </button>
                    </Link>
                </div>
            </div>


            {/* RIGHT SECTION - Mobile*/}
            <div className="md:hidden flex relative w-full
                                   bg-[url('/images/vip/landing_bg.svg')] bg-cover bg-center
                                   rounded-r-[20px]
                                   flex-col 
                                   px-16 py-8">

                {/* Mobile Back Button */}
                <button
                    onClick={() => router.back()}
                    className="md:hidden flex items-center text-white hover:opacity-80 transition-opacity"
                >
                    <ArrowLeft size={18} />
                    <span className="text-base font-bold">Back</span>
                </button>
                {/* Back*/}

                {/* Header / Logo Area */}
                <div className="relative z-30 w-full flex items-center justify-between md:justify-start">

                    <div className="flex items-center absolute mt-20 md:mt-0 left-1/2 -translate-x-1/2 md:static md:translate-x-0">
                        <Image
                            src="/images/vip/logo.svg"
                            alt="Bpayex Logo"
                            width={150}
                            height={50}
                            className="h-8 md:h-10 w-auto"
                        />
                    </div>
                </div>

                {/* Image */}
                <div className="w-full flex justify-center mt-5">
                    <div className="relative h-[400px] w-[400px]">
                        <Image
                            src="/images/vip/vip-card.svg"
                            alt="VIP Cards"
                            fill
                            className="object-cover no-repeat"
                            priority
                        />
                    </div>
                </div>

                {/* lower Mobile Text */}
                <div className="flex max-w-md w-full text-center flex flex-col items-center flex-grow md:justify-center">

                    {/* Label Badge */}
                    <div className="inline-flex items-center gap-1 bg-gradient-to-b from-[#F3D186] via-[#D4AF37] to-[#8C6B1C] text-[#2C1B00] px-4 py-2 rounded-full text-[8px] font-[600] uppercase tracking-[0.2em] mb-2 mx-auto border border-[#D4AF37]/40 backdrop-blur-md shrink-0">
                        VIP Liquidity Access
                    </div>

                    {/* Headline */}
                    <h1 className="text-[18px] font-[600] text-white leading-[1.05] mb-2 tracking-tight shrink-0">
                        Welcome to the
                        <span className="bg-gradient-to-b from-[#F3D186] via-[#D4AF37] to-[#8C6B1C] bg-clip-text text-transparent italic px-2 drop-shadow-sm">
                            VIP
                        </span>
                        Section!
                    </h1>

                    {/* Description */}
                    <p className="text-xs font-small text-white leading-relaxed mb-6 max-w-sm shrink-0">
                        Exclusive access for Tier 3 members to provide liquidity and support platform operations.
                    </p>

                    {/* Call to Action */}
                    <Link href="/vip/terms" className="w-full">
                        <button className="w-full bg-[#00346E] hover:bg-[#002855] text-white py-3 rounded-full font-bold text-base shadow-[0_15px_30px_rgba(0,52,110,0.3)] transition-all active:scale-[0.98]">
                            Start Liquidity Provision
                        </button>
                    </Link>
                </div>
            </div>
        </>
    );
}
