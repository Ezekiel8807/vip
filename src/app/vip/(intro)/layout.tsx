'use client';

import React, { Suspense } from 'react';
import VipIntroLayout from '@/features/vip/onboarding/components/VipIntroLayout';

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <VipIntroLayout>
            <Suspense fallback={null}>
                {children}
            </Suspense>
        </VipIntroLayout>
    );
}
