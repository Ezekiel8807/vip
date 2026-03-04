"use client";

import Container from "@/components/Container";
import { ArrowLeft } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";

function ConfirmProvisionContent() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const amount = Number(searchParams.get("amount") || 0);
    const rate = Number(searchParams.get("rate") || 0);

    // Mock dates to match the design style
    const currentTime = "23 April at 12:59 PM";
    const dueDate = "31 April 2026";

    const handleConfirm = () => {
        alert("Provision Confirmed!");
        router.push("/vip/dashboard");
    };

    const handleDecline = () => {
        router.back();
    };

    return (
        <Container className="px-0 md:px-6 sm:bg-white lg:bg-[#f4f4f4] lg:pt-6">
            <div className="min-h-screen bg-[#f3f4f6] px-6 py-6">

                {/* Back */}
                <button
                    onClick={() => router.back()}
                    className="flex items-center gap-2 text-sm text-gray-700 mb-6 hover:text-black transition"
                >
                    <ArrowLeft size={18} />
                    <span>Back</span>
                </button>

                {/* Title */}
                <div className="mb-6">
                    <h1 className="text-lg font-semibold text-gray-900">
                        Confirm Provision
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Please review your provision details before confirming.
                    </p>
                </div>

                {/* Card */}
                <div className="bg-white rounded-2xl p-6 shadow-sm max-w-md">

                    {/* Amount Block */}
                    <div className="bg-white border border-gray-100 rounded-xl p-6 text-center mb-6">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Amount</p>
                        <h2 className="text-2xl font-bold text-gray-900">
                            ${amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </h2>
                    </div>

                    {/* Detail Rows */}
                    <div className="space-y-4 mb-8">
                        <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-400 font-medium">Liquidity Rate</span>
                            <span className="text-xs font-bold text-green-600">{rate}%</span>
                        </div>

                        <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-400 font-medium">Duration</span>
                            <span className="text-xs font-bold text-gray-900">Weekly</span>
                        </div>

                        <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-400 font-medium">Time</span>
                            <span className="text-xs font-bold text-gray-900">{currentTime}</span>
                        </div>

                        <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-400 font-medium">Due Date</span>
                            <span className="text-xs font-bold text-gray-900">{dueDate}</span>
                        </div>
                    </div>

                    {/* Buttons Section */}
                    <div className="flex flex-col gap-3">
                        <button
                            onClick={handleConfirm}
                            className="w-full bg-[#0f3a70] text-white py-3 rounded-full text-sm font-semibold hover:bg-[#0c2f5a] transition shadow-lg shadow-blue-900/10"
                        >
                            Confirm
                        </button>
                        <button
                            onClick={handleDecline}
                            className="w-full py-3 border border-gray-200 text-gray-500 rounded-full text-sm font-semibold hover:bg-gray-50 transition"
                        >
                            Decline
                        </button>
                    </div>
                </div>
            </div>
        </Container>
    );
}

export default function ConfirmProvisionPage() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
            <ConfirmProvisionContent />
        </Suspense>
    );
}
