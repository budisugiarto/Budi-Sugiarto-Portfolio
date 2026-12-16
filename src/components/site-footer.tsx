'use client';

import Link from 'next/link';
import { ArrowUp, ArrowUpRight, Download } from 'lucide-react';
import { navigation } from '@/data/navigation';
import { profileIdentity } from '@/data/portfolio';

export function SiteFooter() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="shell site-footer__top">
        <div className="site-footer__brand">
          <strong>{profileIdentity.name}</strong>
          <p className="site-footer__tagline">
            <span>Corporate &amp; Brand Communication</span>
            <span>M.Sc. Blockchain · NTU Singapore ’27</span>
          </p>
          <p className="site-footer__location">Jakarta · Singapore</p>
        </div>

        <div className="site-footer__links">
          <p className="site-footer__label">Jelajahi</p>
          <nav aria-label="Navigasi footer">
            {navigation.map(([label, href]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="site-footer__contact">
          <p className="site-footer__label">Kontak &amp; Profil</p>
          <a href={`mailto:${profileIdentity.email}`}>
            {profileIdentity.email}
          </a>
          <a
            href={profileIdentity.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="site-footer__linkedin"
          >
            <span>LinkedIn Profile</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a
            href={profileIdentity.cvUrl}
            download="Budi-Sugiarto-Profile.pdf"
            className="site-footer__cv"
          >
            <span>Unduh Profil PDF</span>
            <Download size={13} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="shell site-footer__bottom">
        <span>© 2026 {profileIdentity.name}</span>
        <button
          type="button"
          className="site-footer__top-btn"
          onClick={handleScrollToTop}
        >
          <span>Kembali ke atas</span>
          <ArrowUp size={14} aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
