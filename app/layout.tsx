import type { Metadata } from 'next';

import './globals.css';
// Temporary Remove it later
import './design-tokens.css';
import { ReactQueryProvider } from '@/contexts/react-query-context';
import { Toaster } from 'sonner';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Aika Stories',
  description: 'Aika Stories',
  keywords: 'Aika Stories',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased" suppressHydrationWarning>
        <ReactQueryProvider>
          <Suspense fallback={<h1>Loading...</h1>}>{children}</Suspense>
        </ReactQueryProvider>
        <Toaster />
      </body>
    </html>
  );
}
