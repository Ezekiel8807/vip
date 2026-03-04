'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useUser } from '@/providers/UserProvider';
import { Skeleton } from '@/components/ui/skeleton';
import { PATHS } from '@/constants/paths';
import { ArrowLeft } from 'lucide-react';

export default function VipEnrollment() {
    const router = useRouter();
    const { user, isUserLoading } = useUser();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        // If user is already a VIP (Tier 3), redirect to dashboard
        if (!isUserLoading && user?.user?.customerLevel === 3) {
            router.push('/vip/dashboard');
        }
    }, [user, isUserLoading, router, setMounted]);

    if (!mounted || isUserLoading || (user?.user?.customerLevel === 3)) {
        return <div className="min-h-screen bg-white" />;
    }

    return (
        <div className="w-full lg:w-1/2 flex flex-col px-8 lg:px-20 py-10 lg:py-16 overflow-y-auto">

            <div
                onClick={() => router.back()}
                className="flex items-center gap-2 text-gray-700 cursor-pointer mb-8 shrink-0"
            >
                <ArrowLeft size={18} />
                <span className="font-medium">Back</span>
            </div>

            <div className="flex flex-col w-full h-full pb-10">
                {/* Progress Bar */}
                <div className="flex items-center justify-between px-2 mb-10 w-full max-w-[400px] mx-auto">
                    {[1, 2, 3, 4].map((step) => (
                        <div key={step} className="flex items-center flex-1 last:flex-none">
                            <div className={`w-10 h-1.5 rounded-full ${step <= 2 ? 'bg-[#00346E]' : 'bg-slate-200'}`}></div>
                            {step < 4 && <div className="flex-1"></div>}
                        </div>
                    ))}
                </div>

                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-black text-slate-900 mb-3 tracking-tight">
                        Enroll as a Liquidity Provider.
                    </h1>
                    <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
                        You're one step away from contributing liquidity to BPayEx. Review your details and confirm.
                    </p>
                </div>

                {/* Account Details Card */}
                <div className="relative w-full min-h-[280px] lg:min-h-[300px] bg-black rounded-[32px] overflow-hidden p-6 mb-8 shadow-2xl border border-white/10 group">
                    <div className="absolute top-6 left-6 z-10">
                        <span className="text-white/60 text-xs font-bold uppercase tracking-widest mb-4 block">Your Account Details</span>
                    </div>

                    {/* Visual Card / Wallet UI */}
                    <div className="relative mt-8 w-full h-full">
                        {/* The Blue Card */}
                        <div className="absolute top-0 left-0 right-0 h-[80%] bg-gradient-to-br from-[#0047AB] via-[#00346E] to-[#001D3D] rounded-2xl overflow-hidden shadow-xl transform transition-transform duration-500 group-hover:-translate-y-2">
                            {/* Noise Texture Overlay */}
                            <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none"></div>

                            <div className="p-4 flex justify-between items-start h-full">
                                <Image src="/images/vip/logo.svg" alt="Bpayex" width={80} height={25} className="brightness-0 invert opacity-80" />
                                <div className="bg-[#F3D186] text-[#2C1B00] px-2 py-0.5 rounded text-[10px] font-black uppercase flex items-center gap-1 shadow-sm shrink-0">
                                    <span className="bg-[#B8860B] text-white rounded-full w-3 h-3 flex items-center justify-center text-[8px]">
                                        {isUserLoading ? '-' : user?.user?.customerLevel || '0'}
                                    </span>
                                    Tier {isUserLoading ? '...' : user?.user?.customerLevel || '0'}
                                </div>
                            </div>
                        </div>

                        {/* The Black Overlay Holder */}
                        <div className="absolute bottom-0 left-0 right-0 h-[75%] bg-[#0A0A0A] rounded-2xl shadow-[0_-10px_30px_rgba(0,0,0,0.5)] flex flex-col items-center justify-center border-t border-white/5">
                            <span className="text-white/40 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">Wallet Balance</span>
                            <div className="flex items-start">
                                <span className="text-white font-black text-3xl mt-1 mr-1">$</span>
                                {isUserLoading ? (
                                    <Skeleton className="h-10 w-40 bg-white/10" />
                                ) : (
                                    <span className="text-white font-black text-4xl tracking-tighter">
                                        {(user?.totalWalletBalance?.usd || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                    </span>
                                )}
                            </div>

                            {/* Tab Indicator at bottom center */}
                            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-12 h-4 bg-[#1A1A1A] rounded-t-lg border-t border-x border-white/10"></div>
                        </div>
                    </div>
                </div>

                {/* Eligible Range Card */}
                <div className="bg-[#FFF9F0] border border-[#F3D186]/30 p-5 rounded-2xl mb-8 flex items-center gap-4 shadow-sm">
                    <div className="w-12 h-12 bg-[#F3D186]/20 rounded-xl flex items-center justify-center shrink-0">
                        <span className="text-[#8C6B1C] font-black text-xl">$</span>
                    </div>
                    <div>
                        <span className="text-slate-500 text-xs font-bold block mb-1">Eligible Provision Range</span>
                        <span className="text-slate-900 font-black text-xl">$10,000 - $50,000</span>
                    </div>
                </div>

                {/* Disclaimer */}
                <p className="text-[11px] text-slate-500 text-center leading-relaxed mb-6 px-4">
                    By proceeding, you authorize BPayEx to initiate your liquidity provision under the selected tier.
                </p>

                {/* Action */}
                <button
                    onClick={() => router.push(PATHS.vipDashboard)}
                    className="w-full bg-[#00346E] hover:bg-[#002855] text-white py-4 rounded-full font-bold text-base shadow-[0_15px_30px_rgba(0,52,110,0.3)] transition-all active:scale-[0.98] mb-8"
                >
                    Start Liquidity Provision
                </button>

                {/* Bottom Links */}
                <div className="flex items-center justify-center gap-2 text-[10px] font-bold text-blue-600/60">
                    <Link href="#" className="hover:underline">BPayEx</Link>
                    <span>|</span>
                    <Link href="#" className="hover:underline">Terms & Conditions</Link>
                </div>
            </div>
        </div >
    );
}
