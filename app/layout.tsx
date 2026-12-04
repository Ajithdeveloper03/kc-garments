import './globals.css';
import type { Metadata } from 'next';
import { StoreProvider } from '@/context/StoreContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';

export const metadata: Metadata = {
  title: 'KC Garments | Kumaran Shirts & Satvik Shirts',
  description:
    'Buy Kumaran Shirts, Satvik Shirts, Dhotis, and Towels from KC Garments. Delivery across Tamil Nadu, Kerala, Andhra Pradesh, and Karnataka.',
  icons: {
    icon: '/kc-garments/hero/logo.png',
    shortcut: '/kc-garments/hero/logo.png',
    apple: '/kc-garments/hero/logo.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/kc-garments/hero/logo.png" type="image/png" />
      </head>
      <body
        style={
          {
            '--font-sans': '"Amazon Ember", Arial, sans-serif',
          } as React.CSSProperties
        }
        className="flex min-h-screen flex-col bg-[#f7f5ef] text-[#0F1111]"
      >
        <StoreProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingActions />
        </StoreProvider>
      </body>
    </html>
  );
}
