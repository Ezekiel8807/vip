import type { Metadata } from 'next';
import { Instrument_Sans } from 'next/font/google';
import './globals.css';
import QueryClientWrapper from '@/components/QueryClientWrapper';
import { Toaster } from '@/components/ui/toaster';
import { ThemeProvider } from '@/providers/ThemeProvider';
import NextTopLoader from 'nextjs-toploader';
import UserProvider from '@/providers/UserProvider';
import { appleStartupImages } from '@/constants/appleStartUpImage';
import TawkVisibilityController from '@/components/TawkVisibilityController';

const APP_NAME = 'Bpayex';
const APP_DEFAULT_TITLE = 'Bpayex';
const APP_TITLE_TEMPLATE = '%s - Bpayex';
const APP_DESCRIPTION = 'Earn bonuses anytime you trade | Convert your crypto to cash in seconds';
const APP_IMAGE = 'https://bonuspay-mvp.vercel.app/slide.png';

export const metadata: Metadata = {
  applicationName: APP_NAME,
  title: {
    default: APP_DEFAULT_TITLE,
    template: APP_TITLE_TEMPLATE,
  },
  description: APP_DESCRIPTION,
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
    shortcut: ['/favicon.ico'],
    apple: [
      { url: '/pwa/apple-icon-180.png' },
      { url: '/pwa/apple-icon-180.png', sizes: '180x180', type: 'image/png' },
    ],
    other: appleStartupImages.map((item) => ({ rel: item.rel, url: item.href, media: item.media })),
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    type: 'website',
    siteName: APP_NAME,
    title: {
      default: APP_DEFAULT_TITLE,
      template: APP_TITLE_TEMPLATE,
    },
    description: APP_DESCRIPTION,
    images: APP_IMAGE,
  },
  twitter: {
    card: 'summary',
    title: {
      default: APP_DEFAULT_TITLE,
      template: APP_TITLE_TEMPLATE,
    },
    description: APP_DESCRIPTION,
    images: APP_IMAGE,
  },
};

// export const viewport: Viewport = {
//   themeColor: [
//     { media: '(prefers-color-scheme: dark)', color: '#000000' },
//     { media: '(prefers-color-scheme: light)', color: '#ffffff' },
//   ],
// };

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  display: 'swap',
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${instrumentSans.className} antialiased`}>
        <NextTopLoader color="#00326D" showSpinner={false} height={5} />
        <QueryClientWrapper>
          <UserProvider>
            <ThemeProvider
              attribute="class"
              defaultTheme="light"
              enableSystem
              disableTransitionOnChange
            >
              {children}{' '}
            </ThemeProvider>
          </UserProvider>
        </QueryClientWrapper>
        <Toaster />
        <TawkVisibilityController />
      </body>
    </html>
  );
}
