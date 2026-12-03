import './globals.css';
import type { Metadata } from 'next';
import { StoreProvider } from '@/context/StoreContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';

export const metadata: Metadata = {
  title: 'KC Garments | Kumaran Shirts & Satvik Shirts — South Indian Apparel',
  description:
    'Shop Kumaran Shirts and Satvik Shirts by KC Garments. Serving Tamil Nadu, Kerala, Andhra Pradesh, and Karnataka.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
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
