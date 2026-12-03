
'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isDashboard = /^\/(admin|operator|customer)(\/|$)/.test(pathname);
  const isHome = pathname === '/';

  if (isDashboard) {
    return <div className="min-h-screen bg-slate-50">{children}</div>;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main
        className={
          isHome
            ? 'w-full flex-1 m-0 p-0 max-w-none'
            : 'mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8'
        }
      >
        {children}
      </main>

      <Footer />
    </div>
  );
}
