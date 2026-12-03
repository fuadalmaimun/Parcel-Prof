import type { ReactNode } from 'react';
import DashboardShell from '@/components/DashboardShell';

export default function OperatorLayout({ children }: { children: ReactNode }) {
  return <DashboardShell role="operator">{children}</DashboardShell>;
}
