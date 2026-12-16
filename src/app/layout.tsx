import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteHeader } from '@/components/site-header';
import { navigation } from '@/data/navigation';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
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
            <div className="site-footer__brand">
              <strong>Budi Sugiarto</strong>
              <p>Teknologi, riset, dan produk.</p>
            </div>
            <div className="site-footer__links">
              <p className="site-footer__label">Jelajahi</p>
              <nav aria-label="Navigasi footer">
                {navigation.map(([label, href]) => (
                  <Link key={href} href={href}>{label}</Link>
                ))}
              </nav>
            </div>
            <div className="site-footer__contact">
              <p className="site-footer__label">Kontak langsung</p>
              <a href="mailto:budisugiartofoam@gmail.com">
                budisugiartofoam@gmail.com
              </a>
            </div>
          </div>
          <div className="shell site-footer__name" aria-hidden="true">BUDI SUGIARTO</div>
          <div className="shell site-footer__bottom">
            <span>© 2026 Budi Sugiarto</span>
          </div>
        </footer>
      </body>
    </html>
  );
}