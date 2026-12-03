'use client';

import { useEffect, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldAlert } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { SkeletonCard } from '@/components/ui';

export default function ProtectedRoute({
  roles,
  children,
}: {
  roles?: string[];
  children: ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/login');
    }
  }, [loading, user, router]);

  if (loading) {
    return (
      <div className="space-y-4">
        <SkeletonCard />
        <SkeletonCard />
      </div>
    );
  }
  if (!user) {
    return (
      <div className="space-y-4">
        <SkeletonCard />
      </div>
    );
  }
  if (roles && !roles.includes(user.role)) {
    return (
      <div className="card mx-auto max-w-2xl">
        <h1 className="flex items-center gap-2 text-xl font-bold text-red-600">
          <ShieldAlert className="h-6 w-6" /> Access denied
        </h1>
        <p className="mt-2 text-slate-600">
          Your role ({user.role}) cannot open this page.
        </p>
      </div>
    );
  }
  return <>{children}</>;
}
