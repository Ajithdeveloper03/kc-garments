import './globals.css';
import type { Metadata } from 'next';
import { StoreProvider } from '@/context/StoreContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Kumaran Shirts by KC Garments — Premium Indian Apparel & Handloom',
  description:
    'Shop premium Men’s Shirts, Women’s Wear, Traditional Dhoti/Veshti, Handloom Towels, Combo Offers, and Accessories by KC Garments.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300..800;1,9..40,300..800&family=Playfair+Display:ital,wght@0,400..800;1,400..800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        style={
          {
            '--font-sans': '"DM Sans", system-ui, -apple-system, sans-serif',
            '--font-display': '"Playfair Display", Georgia, serif',
          } as React.CSSProperties
        }
        className="flex min-h-screen flex-col bg-[#f7f5ef] text-[#1a1a18]"
      >
        <StoreProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
