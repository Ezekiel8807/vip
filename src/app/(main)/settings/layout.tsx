/* eslint-disable @typescript-eslint/no-explicit-any */

'use client';

import React from 'react';

import Script from 'next/script';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Script
        id="tawkto-script"
        src="https://embed.tawk.to/68107a85e616e1190d99e259/1iq05t6s6"
        strategy="lazyOnload"
        onLoad={() => {
          (window as any).Tawk_API = (window as any).Tawk_API || {};
          (window as any).Tawk_LoadStart = new Date();
        }}
      />
    </>
  );
}
