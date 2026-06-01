import type { Metadata } from 'next';
import './globals.css';
import ClientLayout from '@/components/layout/ClientLayout';
import { getMetadata } from '@/lib/seo';

// Base layout metadata
export const metadata: Metadata = getMetadata({
  title: 'Lake Shore Heating & Cooling | Premium HVAC in Brainerd Lakes',
  description: 'Family-owned HVAC contractor in Nisswa, MN providing premium heating and cooling installations, emergency repairs, AC service, and maintenance plans.',
  path: '/',
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
