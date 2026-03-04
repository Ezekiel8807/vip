'use client';

import React from 'react';
import { ArrowLeft, SlidersHorizontal, Share } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Container from "@/components/Container";
import { VIP_PROVISIONS, VipTransaction } from '@/features/vip/data';
import ProvisionCard from '@/features/vip/provisions/components/ProvisionCard';

export default function VipProvisions() {
    const router = useRouter();
    const sections = VIP_PROVISIONS;

    return (
        <Container className="bg-white min-h-screen px-0 lg:px-6">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-6 sticky top-0 bg-white z-10 border-b border-slate-50 lg:border-none">
                <button
                    onClick={() => router.back()}
                    className="p-2 -ml-2 hover:bg-slate-100 rounded-full transition-colors"
                >
                    <ArrowLeft size={24} className="text-slate-900" />
                </button>
                <h1 className="text-xl font-black text-slate-900 absolute left-1/2 -translate-x-1/2">
                    Provision
                </h1>
                <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                        <SlidersHorizontal size={24} className="text-slate-900" />
                    </button>
                    <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                        <Share size={24} className="text-slate-900" />
                    </button>
                </div>
            </div>

            {/* List Content */}
            <div className="max-w-2xl mx-auto w-full px-6 py-4">
                {sections.map((section: { title: string; items: VipTransaction[] }) => (
                    <div key={section.title} className="mb-8 last:mb-0">
                        <h2 className="text-xl font-black text-slate-900 mb-6">{section.title}</h2>
                        <div className="flex flex-col">
                            {section.items.map((item: VipTransaction) => (
                                <ProvisionCard key={item.id} item={item} />
                            ))}
                        </div>
                    </div>
                ))}

                {/* Scroll Spacer */}
                <div className="h-20"></div>
            </div>
        </Container>
    );
}