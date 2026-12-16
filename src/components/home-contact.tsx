'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, Copy } from 'lucide-react';
import { SectionLabel } from '@/components/section-label';
import { profileIdentity } from '@/data/portfolio';

export function HomeContact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileIdentity.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="shell home-section home-contact" aria-labelledby="home-contact-heading">
      <div className="home-contact__content">
        <SectionLabel number="03">Kontak</SectionLabel>
        <h2 id="home-contact-heading">Mari berbincang.</h2>
        <p className="home-contact__desc">
          Terbuka untuk diskusi akademik, kolaborasi riset komunikasi merek &amp; blockchain, maupun pengembangan produk digital.
        </p>
        <div className="home-contact__actions">
          <Link href="/contact" className="button button--primary">
            Buka halaman kontak <ArrowUpRight size={16} />
          </Link>
          <button
            type="button"
            className="button button--outline home-contact__copy"
            onClick={handleCopyEmail}
            aria-live="polite"
          >
            {copied ? (
              <>
                <Check size={15} /> Email tersalin
              </>
            ) : (
              <>
                <Copy size={15} /> Salin email
              </>
            )}
          </button>
        </div>
      </div>

      <Link href="/contact" className="home-contact__visual">
        <div className="home-contact__visual-top">
          <span>NTU ’27 · Riset · Kolaborasi</span>
        </div>
        <div className="home-contact__visual-bottom">
          <strong>Diskusi · Kolaborasi · Karya</strong>
          <ArrowRight size={34} />
        </div>
      </Link>
    </section>
  );
}
