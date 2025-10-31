import { ReactNode } from 'react';

// Force dynamic rendering for Clerk compatibility with Next.js 15
export const dynamic = 'force-dynamic';

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}

