/* eslint-disable @typescript-eslint/no-explicit-any */

'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { PATHS } from '@/constants/paths';

export default function TawkVisibilityController() {
  const pathname = usePathname();

  useEffect(() => {
    const showOnPages = [PATHS.SETTINGS];

    // Wait for Tawk_API to be ready
    const interval = setInterval(() => {
      if (typeof window !== 'undefined' && (window as any).Tawk_API) {
        // eslint-disable-next-line prefer-destructuring, @typescript-eslint/naming-convention
        const Tawk_API = (window as any).Tawk_API;

        if (showOnPages.includes(pathname)) {
          Tawk_API.showWidget();
        } else {
          Tawk_API.hideWidget();
        }

        clearInterval(interval); // Stop checking once handled
      }
    }, 300);

    return () => clearInterval(interval);
  }, [pathname]);

  return null;
}
