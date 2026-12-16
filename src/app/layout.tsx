import type { Metadata } from 'next';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'Budi Sugiarto | Professional & Academic Portfolio',
  description:
    'Portofolio profesional dan akademik Budi Sugiarto — Incoming Master’s Student at Nanyang Technological University (NTU), Class of 2027, berfokus pada Corporate & Brand Communication, Blockchain, dan produk digital.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" data-scroll-behavior="smooth">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}