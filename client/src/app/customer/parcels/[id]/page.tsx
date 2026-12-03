'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import ParcelDetail from '@/components/ParcelDetail';
import ProtectedRoute from '@/components/ProtectedRoute';
import { SkeletonCard } from '@/components/ui';

export const dynamic = 'force-dynamic';

function CustomerParcelDetailInner({ id }: { id: string }) {
  const searchParams = useSearchParams();
  const booked = searchParams.get('booked') === '1';
  const trackingId = searchParams.get('trackingId') ?? undefined;
  return <ParcelDetail id={id} booked={booked} trackingId={trackingId} />;
}

export default function CustomerParcelDetailPage({
  params,
}: {
  params: { id: string };
}) {
  return (
    <ProtectedRoute roles={['customer']}>
      <Suspense
        fallback={
          <div className="space-y-4">
            <SkeletonCard />
            <SkeletonCard />
          </div>
        }
      >
        <CustomerParcelDetailInner id={params.id} />
      </Suspense>
    </ProtectedRoute>
  );
}
