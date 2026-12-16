import type { Metadata } from 'next';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'Budi Sugiarto | From Opportunity to Impact',
  description:
    'Perjalanan belajar, pengalaman teknologi, dan rencana kontribusi Budi Sugiarto — Awardee LPDP & Incoming M.Sc. Blockchain di NTU Singapore (Class of 2027), lulusan D4 Software Engineering UGM, dengan 8 tahun pengalaman di ekosistem United Tractors.',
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