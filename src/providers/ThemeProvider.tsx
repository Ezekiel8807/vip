/* eslint-disable react/jsx-props-no-spreading */

'use client';

import * as React from 'react';
import { ThemeProvider as NextThemesProvider, useTheme } from 'next-themes';
import { usePathname } from 'next/navigation';
import { useUser } from './UserProvider';

function SetThemeWrapper({ children }: React.PropsWithChildren) {
  const { user } = useUser();
  const { setTheme } = useTheme();

  React.useEffect(() => {
    if (user) {
      const { theme } = user.user.preferences;
      setTheme(theme);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const pathname = usePathname();
  React.useEffect(() => {
    let themeColorMetaTag = document.querySelector('meta[name="theme-color"]');

    if (!themeColorMetaTag) {
      themeColorMetaTag = document.createElement('meta');
      themeColorMetaTag.setAttribute('name', 'theme-color');
      document.head.appendChild(themeColorMetaTag);
    }

    const updateThemeColor = () => {
      const isDarkMode = document.documentElement.classList.contains('dark');
      const themeColor = isDarkMode ? '#121212' : '#FFFFFF';
      themeColorMetaTag?.setAttribute('content', themeColor);
    };

    const observer = new MutationObserver(() => {
      updateThemeColor();
    });

    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    return () => {
      observer.disconnect();
    };
  }, [pathname]);

  return children;
}

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider {...props}>
      <SetThemeWrapper>{children}</SetThemeWrapper>
    </NextThemesProvider>
  );
}
