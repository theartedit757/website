import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'THE ART EDIT | Contemporary Art Gallery & Curations',
  description: 'Curated space dedicated to celebrating art in all its forms. Discover, experience, and collect fine artworks from visionary contemporary artists.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#F6E9DC] text-[#271D15]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
