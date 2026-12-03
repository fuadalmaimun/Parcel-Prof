'use client';

import ParcelDetail from '@/components/ParcelDetail';
import ProtectedRoute from '@/components/ProtectedRoute';

export const dynamic = 'force-dynamic';

export default function AdminParcelDetailPage({
  params,
}: {
  params: { id: string };
}) {
  return (
    <ProtectedRoute roles={['admin']}>
      <ParcelDetail id={params.id} />
    </ProtectedRoute>
  );
}
