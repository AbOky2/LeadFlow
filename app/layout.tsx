import type { Metadata } from 'next';
import { ClerkProvider } from '@clerk/nextjs';
import { frFR } from '@clerk/localizations';
import './globals.css';

export const metadata: Metadata = {
  title: 'LeadFlow AI - Génération de messages LinkedIn par IA',
  description: 'Générez des messages LinkedIn personnalisés et authentiques pour vos prospects avec l\'intelligence artificielle GPT-4o-mini',
  keywords: ['LinkedIn', 'prospection', 'IA', 'GPT-4', 'automatisation', 'SaaS'],
};

// Force dynamic rendering for Clerk compatibility with Next.js 15
export const dynamic = 'force-dynamic';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider localization={frFR}>
      <html lang="fr">
        <body className="antialiased">
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}

