"use client";

import Container from "@/components/Container";
import { ArrowLeft } from "lucide-react";
import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";

export default function LiquidityProvisionSetup() {
    const router = useRouter();

    const balance = 65500.9;
    const [amount, setAmount] = useState<number>(0);

    // Dynamic Rate Logic
    const rate = useMemo(() => {
        if (amount >= 10000 && amount <= 29999) return 2;
        if (amount >= 30000 && amount <= 50000) return 3;
        return 0;
    }, [amount]);

    // Handle input change (numbers only)
    const handleAmountChange = (value: string) => {
        const numericValue = Number(value.replace(/,/g, ""));
        if (!isNaN(numericValue)) {
            setAmount(numericValue);
        }
    };

    // Back Button Handler (Safe Fallback)
    const handleBack = () => {
        if (window.history.length > 1) {
            router.back();
        } else {
            router.push("/dashboard");
        }
    };

    return (
        <Container className="px-0 md:px-6 sm:bg-white lg:bg-[#f4f4f4] lg:pt-6">
            <div className="min-h-screen bg-[#f3f4f6] px-6 py-6">

                {/* Back */}
                <button
                    onClick={handleBack}
                    className="flex items-center gap-2 text-sm text-gray-700 mb-6 hover:text-black transition"
                >
                    <ArrowLeft size={18} />
                    <span>Back</span>
                </button>

                {/* Title */}
                <div className="mb-6">
                    <h1 className="text-lg font-semibold text-gray-900">
                        Set Up Your Liquidity Provision
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Configure your provision amount and review the details.
                    </p>
                </div>

                {/* Card */}
                <div className="bg-white rounded-2xl p-6 shadow-sm max-w-md">

                    {/* Enter Amount */}
                    <div className="mb-4">
                        <div className="flex justify-between text-xs text-gray-500 mb-1">
                            <span>Enter Amount</span>
                            <span>Balance: {balance.toLocaleString()} USDT</span>
                        </div>

                        <div className="border border-gray-300 rounded-md px-3 py-2 flex items-center">
                            <span className="text-gray-700 mr-1">$</span>
                            <input
                                type="text"
                                value={amount ? amount.toLocaleString() : ""}
                                onChange={(e) => handleAmountChange(e.target.value)}
                                className="w-full outline-none text-sm"
                                placeholder="Enter amount"
                            />
                        </div>
                    </div>

                    {/* Weekly Rate Badge */}
                    <div className="mb-4">
                        <span className="bg-[#1e3a6d] text-white text-[10px] px-2 py-1 rounded">
                            Weekly Rate: {rate}%
                        </span>
                    </div>

                    {/* Slider */}
                    <div className="mb-6">
                        <div className="flex justify-between text-[10px] text-gray-400 mb-1">
                            <span>Min</span>
                            <span>Max</span>
                        </div>

                        <input
                            type="range"
                            min="0"
                            max="50000"
                            step="1000"
                            value={amount}
                            onChange={(e) => setAmount(Number(e.target.value))}
                            className="w-full accent-[#1e3a6d]"
                        />

                        <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                            <span>0</span>
                            <span>10k</span>
                            <span>20k</span>
                            <span>30k</span>
                            <span>50k</span>
                        </div>
                    </div>

                    {/* Stats Section */}
                    <div className="border-t border-gray-200 pt-4 text-sm">

                        <div className="flex justify-between mb-3">
                            <div>
                                <p className="font-semibold text-gray-900">{rate}%</p>
                                <p className="text-xs text-gray-400">Applicable Rate</p>
                            </div>

                            <div className="text-right">
                                <p className="font-semibold text-gray-900">Weekly</p>
                                <p className="text-xs text-gray-400">Duration</p>
                            </div>
                        </div>

                        <div className="flex justify-between mb-2 text-xs text-gray-600">
                            <span>Balance</span>
                            <span>$ {balance.toLocaleString()}</span>
                        </div>

                        <div className="flex justify-between text-xs text-gray-600">
                            <span>Provision Amount</span>
                            <span>$ {amount.toLocaleString()}</span>
                        </div>

                    </div>

                    {/* Button */}
                    <button
                        disabled={amount === 0 || amount > balance}
                        onClick={() => router.push(`/vip/confirm-provision?amount=${amount}&rate=${rate}`)}
                        className="w-full mt-6 bg-[#0f3a70] disabled:bg-gray-400 text-white py-3 rounded-full text-sm font-semibold hover:bg-[#0c2f5a] transition"
                    >
                        Liquidate to BpayEx
                    </button>

                </div>
            </div>
        </Container>
    );
}