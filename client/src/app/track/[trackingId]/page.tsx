'use client';

import TrackPanel from '@/components/TrackPanel';

export const dynamic = 'force-dynamic';

export default function TrackByIdPage({
  params,
}: {
  params: { trackingId: string };
}) {
  return <TrackPanel initialId={params.trackingId} />;
}
