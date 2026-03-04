import React, { Suspense } from 'react';
import TopNavbar from '@/components/TopNavbar';
import Sidebar from '@/components/Sidebar';
import BottomNavbar from '@/components/BottomNavbar';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <section className="flex min-h-svh flex-col">
      <TopNavbar />
      <div className="flex grow flex-col">
        <Sidebar />
        <Suspense>{children}</Suspense>
      </div>
      <BottomNavbar />
    </section>
  );
}
