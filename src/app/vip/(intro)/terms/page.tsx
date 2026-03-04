'use client';

import React, { useState, useEffect } from 'react';
import {
    ShieldCheck,
    FileText,
    AlertTriangle,
    Wallet,
    ChevronDown,
    ChevronUp,
    CheckSquare,
    ArrowLeft
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { PATHS } from '@/constants/paths';
import { useUser } from '@/providers/UserProvider';
import { Skeleton } from '@/components/ui/skeleton';

const AccordionItem = ({
    title,
    icon: Icon,
    children,
    isOpen,
    onToggle
}: {
    title: string;
    icon: any;
    children: React.ReactNode;
    isOpen: boolean;
    onToggle: () => void;
}) => (
    <div className={`border border-slate-200 rounded-xl mb-4 overflow-hidden transition-all duration-200 ${isOpen ? 'bg-white shadow-sm' : 'bg-[#F8FAFC]'}`}>
        <button
            onClick={onToggle}
            className="w-full flex items-center justify-between p-4 text-left"
        >
            <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${isOpen ? 'bg-blue-50 text-blue-600' : 'bg-white text-slate-500 shadow-sm'}`}>
                    <Icon size={18} />
                </div>
                <span className={`font-bold text-sm ${isOpen ? 'text-slate-900' : 'text-slate-600'}`}>{title}</span>
            </div>
            {isOpen ? <ChevronUp size={18} className="text-slate-400" /> : <ChevronDown size={18} className="text-slate-400" />}
        </button>
        <div className={`px-4 pb-4 text-slate-500 text-sm leading-relaxed transition-all duration-200 ${isOpen ? 'block' : 'hidden'}`}>
            <div className="pt-2 border-t border-slate-100 mt-2">
                {children}
            </div>
        </div>
    </div>
);

export default function VipTerms() {
    const router = useRouter();
    const { user, isUserLoading } = useUser();
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const [agreed, setAgreed] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        // If user is already a VIP (Tier 3), redirect to dashboard
        if (!isUserLoading && user?.user?.customerLevel === 3) {
            router.push('/vip/dashboard');
        }
    }, [user, isUserLoading, router]);

    const toggleAccordion = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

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
                <div className="flex items-center justify-between px-2 mb-8 w-full max-w-[400px] mx-auto">
                    {[1, 2, 3, 4].map((step) => (
                        <div key={step} className="flex items-center flex-1 last:flex-none">
                            <div className={`w-10 h-1.5 rounded-full ${step === 1 ? 'bg-[#00346E]' : 'bg-slate-200'}`}></div>
                            {step < 4 && <div className="flex-1"></div>}
                        </div>
                    ))}
                </div>

                {/* Greeting Box */}
                <div className="bg-gradient-to-br from-white to-[#FFF9F0] border border-[#F3D186]/20 p-6 rounded-2xl mb-8 shadow-sm">
                    {(!mounted || isUserLoading) ? (
                        <Skeleton className="h-8 w-40 mb-2" />
                    ) : (
                        <h2 className="text-xl font-black text-slate-900 mb-2 truncate">
                            Hi {user?.user?.firstName || 'Valued Member'}, 👋
                        </h2>
                    )}
                    <p className="text-sm text-slate-600 leading-relaxed">
                        Before you start liquidating provision, Please read and accept our <span className="text-blue-600 font-bold cursor-pointer hover:underline">Terms and Conditions</span>
                    </p>
                </div>

                {/* Title */}
                <h1 className="text-2xl font-black text-slate-900 mb-6 tracking-tight">
                    Liquidity Provider Terms and Conditions
                </h1>

                {/* Accordions */}
                <div className="flex flex-col">
                    <AccordionItem
                        title="Eligibility"
                        icon={ShieldCheck}
                        isOpen={openIndex === 0}
                        onToggle={() => toggleAccordion(0)}
                    >
                        To participate in the liquidity provision program, you must be at least 18 years old and legally permitted to use financial services in your jurisdiction. You must complete account registration and any required identity verification before contributing funds. By participating, you confirm that the funds you provide belong to you and are obtained legally. You also confirm that you understand how liquidity provision works and that you are financially capable of handling potential losses. The platform reserves the right to restrict, suspend, or terminate access if eligibility requirements are not met.
                    </AccordionItem>

                    <AccordionItem
                        title="Provision Details"
                        icon={FileText}
                        isOpen={openIndex === 1}
                        onToggle={() => toggleAccordion(1)}
                    >
                        Liquidity provision involves contributing digital assets to specific pools to facilitate trading on the platform. Your contributions are subject to processing times and may be locked for certain periods as specified for each program tier.
                    </AccordionItem>

                    <AccordionItem
                        title="Risks"
                        icon={AlertTriangle}
                        isOpen={openIndex === 2}
                        onToggle={() => toggleAccordion(2)}
                    >
                        Participants should be aware of risks including market volatility, smart contract vulnerabilities, and potential impermanent loss. Assets are not insured and participation is at your own risk.
                    </AccordionItem>

                    <AccordionItem
                        title="Withdrawal"
                        icon={Wallet}
                        isOpen={openIndex === 3}
                        onToggle={() => toggleAccordion(3)}
                    >
                        Withdrawal of provided liquidity is subject to the terms of the specific provision cycle. Processing times and any applicable fees will be displayed at the time of withdrawal request.
                    </AccordionItem>
                </div>

                {/* Supporting Documents */}
                <div className="mb-8">
                    <p className="text-sm font-bold text-slate-900">
                        Supporting Documents: <Link href="#" className="text-blue-600 hover:underline">BPayEx Liquidity Guidelines</Link>
                    </p>
                </div>

                {/* Agreement Checkbox Selection */}
                <div
                    onClick={() => setAgreed(!agreed)}
                    className={`flex items-center gap-4 p-5 rounded-2xl mb-10 cursor-pointer transition-all duration-300 border shadow-sm select-none ${agreed
                        ? 'bg-blue-50/50 border-blue-200'
                        : 'bg-white border-slate-100 hover:border-slate-300'
                        }`}
                >
                    <div className={`w-6 h-6 rounded-md flex items-center justify-center transition-all duration-300 ${agreed
                        ? 'bg-blue-600 border-blue-600 shadow-md shadow-blue-600/20'
                        : 'bg-white border-2 border-slate-200 group-hover:border-slate-400'
                        }`}>
                        {agreed && <CheckSquare size={16} className="text-white" />}
                    </div>
                    <div className="flex flex-col">
                        <span className={`text-sm font-black transition-colors ${agreed ? 'text-slate-900' : 'text-slate-600'}`}>
                            Accept Terms & Conditions
                        </span>
                        <span className="text-[11px] text-slate-500 font-medium">
                            I have read and acknowledged the liquidity provision guidelines
                        </span>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex flex-row md:flex-col gap-4">
                    <button
                        onClick={() => router.push(PATHS.dashboard)}
                        className="flex-1 md:w-full py-4 rounded-full font-bold text-[#00346E] bg-white border-2 border-[#00346E] hover:bg-slate-50 transition-all duration-200 order-1 md:order-2"
                    >
                        Decline
                    </button>
                    <button
                        disabled={!agreed}
                        onClick={() => router.push(PATHS.vipEnrollment)}
                        className={`flex-1 md:w-full py-4 rounded-full font-bold text-base transition-all duration-300 shadow-lg order-2 md:order-1 ${agreed
                            ? 'bg-[#00346E] text-white hover:bg-[#002855] shadow-blue-900/10'
                            : 'bg-[#E2E8F0] text-slate-400 cursor-not-allowed shadow-none'
                            }`}
                    >
                        Proceed
                    </button>
                </div>
            </div>
        </div>
    );
}