import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Menu } from 'lucide-react';
import './globals.css';

export const metadata: Metadata = { title: 'Budi Sugiarto | Professional & Academic Portfolio', description: 'Professional and academic portfolio of Budi Sugiarto.' };
const links = [
  ['Tentang', '/about'],
  ['Pengalaman', '/experience'],
  ['Proyek', '/projects'],
  ['Akademik', '/academia'],
  ['Wawasan', '/insight'],
  ['Pencapaian', '/achievement'],
  ['Kontak', '/contact'],
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>
        <header className="site-header">
          <div className="shell site-header__inner">
            <Link href="/" className="brand">Budi Sugiarto</Link>
            <nav className="site-nav" aria-label="Navigasi utama">
              {links.map(([label, href]) => (
                <Link key={href} href={href}>{label}</Link>
              ))}
            </nav>
            <div className="site-header__actions">
              <Link href="/contact" aria-label="Hubungi Budi" className="icon-link">
                <ArrowUpRight size={17} />
              </Link>
              <details className="mobile-menu">
                <summary aria-label="Buka menu">
                  <Menu size={19} />
                </summary>
                <nav aria-label="Navigasi seluler">
                  {links.map(([label, href]) => (
                    <Link key={href} href={href}>{label}</Link>
                  ))}
                </nav>
              </details>
            </div>
          </div>
        </header>
        {children}
        <footer className="site-footer">
          <div className="shell site-footer__top">
            <div>
              <strong>Budi Sugiarto</strong>
              <p>Teknologi · Riset · Produk</p>
            </div>
            <nav aria-label="Navigasi footer">
              {links.map(([label, href]) => (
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