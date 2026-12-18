'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function HomeContact() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setError('Masukkan alamat email Anda terlebih dahulu.');
      return;
    }

    if (!EMAIL_PATTERN.test(trimmed)) {
      setError('Format email belum valid. Contoh: nama@institusi.ac.id');
      return;
    }

    setError('');
    router.push(`/contact?email=${encodeURIComponent(trimmed)}#kolaborasi-form`);
  };

  return (
    <section className="shell home-section home-contact-wrap" aria-labelledby="home-contact-heading">
      <div className="home-contact-banner">
        <svg
          className="home-contact-banner__arch home-contact-banner__arch--left"
          viewBox="0 0 260 360"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M-20 360V170C-20 76 56 0 150 0C214 0 248 44 248 118V360"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <path
            d="M-20 360V205C-20 128 42 66 119 66C174 66 206 106 206 168V360"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <path
            d="M-20 360V242C-20 180 30 130 92 130C138 130 164 162 164 214V360"
            stroke="currentColor"
            strokeWidth="2.5"
          />
        </svg>

        <svg
          className="home-contact-banner__arch home-contact-banner__arch--right"
          viewBox="0 0 260 360"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M280 360V170C280 76 204 0 110 0C46 0 12 44 12 118V360"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <path
            d="M280 360V205C280 128 218 66 141 66C86 66 54 106 54 168V360"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <path
            d="M280 360V242C280 180 230 130 168 130C122 130 96 162 96 214V360"
            stroke="currentColor"
            strokeWidth="2.5"
          />
        </svg>

        <div className="home-contact-banner__inner">
          <h2 id="home-contact-heading">
            Kolaborasi Riset
            <br className="home-contact-banner__br" /> &amp; Berbagi Teknologi
          </h2>
          <p className="home-contact-banner__desc">
            Terbuka untuk diskusi riset terapan VR dan Distributed Ledger Technology,
            <br className="home-contact-banner__br" /> arsitektur sistem digital, serta sesi
            berbagi edukasi.
          </p>

          <form className="home-contact-banner__form" onSubmit={handleSubmit} noValidate>
            <div className={`home-contact-banner__pill ${error ? 'has-error' : ''}`}>
              <label htmlFor="home-collab-email" className="sr-only">
                Alamat email Anda
              </label>
              <input
                id="home-collab-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (error) setError('');
                }}
                placeholder="Masukkan email Anda di sini"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'home-collab-email-error' : undefined}
              />
              <button
                type="submit"
                className="home-contact-banner__submit"
                aria-label="Lanjutkan ke halaman Kontak"
              >
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </div>

            {error ? (
              <p id="home-collab-email-error" className="home-contact-banner__error" role="alert">
                {error}
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
