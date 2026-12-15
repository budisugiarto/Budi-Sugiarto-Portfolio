import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteHeader } from '@/components/site-header';
import { navigation } from '@/data/navigation';
import './globals.css';

export const metadata: Metadata = { title: 'Budi Sugiarto | Professional & Academic Portfolio', description: 'Professional and academic portfolio of Budi Sugiarto.' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" data-scroll-behavior="smooth">
      <body>
        <SiteHeader />
        {children}
        <footer className="site-footer">
          <div className="shell site-footer__top">
            <div>
              <strong>Budi Sugiarto</strong>
              <p>Teknologi · Riset · Produk</p>
            </div>
            <nav aria-label="Navigasi footer">
              {navigation.map(([label, href]) => (
                <Link key={href} href={href}>{label}</Link>
              ))}
            </nav>
          </div>
          <div className="shell site-footer__name" aria-hidden="true">BUDI SUGIARTO</div>
          <div className="shell site-footer__bottom">
            <span>Portfolio pribadi</span>
            <span>© 2025 Budi Sugiarto</span>
          </div>
        </footer>
      </body>
    </html>
  );
}