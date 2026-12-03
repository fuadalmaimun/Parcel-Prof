'use client';

import ParcelDetail from '@/components/ParcelDetail';
import ProtectedRoute from '@/components/ProtectedRoute';

export const dynamic = 'force-dynamic';

export default function OperatorParcelDetailPage({
  params,
}: {
  params: { id: string };
}) {
  return (
    <ProtectedRoute roles={['operator']}>
      <ParcelDetail id={params.id} />
    </ProtectedRoute>
  );
}
