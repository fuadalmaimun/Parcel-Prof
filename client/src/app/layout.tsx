import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from 'sonner';
import { AuthProvider } from '@/context/AuthContext';
import MotionProvider from '@/components/MotionProvider';
import SiteChrome from '@/components/SiteChrome';
import './globals.css';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  title: 'ParcelPro — Delivering Beyond Boundaries',
  description:
    'ParcelPro is the online courier platform of Bangla Express Courier Ltd. — nationwide delivery, live tracking, cash on delivery and secure online payment.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <MotionProvider>
          <AuthProvider>
            <SiteChrome>{children}</SiteChrome>
            <Toaster
              richColors
              position="top-center"
              toastOptions={{
                style: { borderRadius: '12px', border: '1px solid #e2e8f0' },
              }}
            />
          </AuthProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
