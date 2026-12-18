'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { ArrowUpRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { profileIdentity } from '@/data/portfolio';

const TOPICS = [
  'Kolaborasi Riset (VR & Blockchain/DLT)',
  'Share Teknologi & Edukasi Vokasi',
  'Arsitektur Sistem & Digitalisasi',
  'Diskusi Beasiswa LPDP / NTU',
  'Lainnya',
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactCollaborationForm() {
  const searchParams = useSearchParams();
  const initialEmail = searchParams.get('email')?.trim() ?? '';

  const [name, setName] = useState('');
  const [email, setEmail] = useState(initialEmail);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialEmail) {
      setEmail(initialEmail);
    }
  }, [initialEmail]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedEmail || !EMAIL_PATTERN.test(trimmedEmail)) {
      setError('Mohon isi alamat email Anda yang valid agar mudah dihubungi kembali.');
      return;
    }

    if (!trimmedMessage) {
      setError('Tuliskan pesan singkat atau topik kolaborasi yang ingin didiskusikan.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setMessage('');
    setError('');
  };

  const mailtoSubject = `[Kolaborasi] ${topic}${name.trim() ? ` — ${name.trim()}` : ''}`;
  const mailtoBody = [
    `Dari: ${name.trim() || '-'} (${email.trim()})`,
    `Topik: ${topic}`,
    '',
    message.trim(),
  ].join('\n');
  const mailtoHref = `mailto:${profileIdentity.email}?subject=${encodeURIComponent(mailtoSubject)}&body=${encodeURIComponent(mailtoBody)}`;

  if (submitted) {
    return (
      <div className="contact-form-card contact-form-card--submitted" id="kolaborasi-form">
        <div className="contact-form-card__status">
          <CheckCircle2 size={20} aria-hidden="true" />
          <span>Ringkasan pesan siap dikirim</span>
        </div>
        <h3>Terima kasih, draf kolaborasi Anda sudah disiapkan.</h3>
        <p>
          Lanjutkan dengan membuka aplikasi email Anda menggunakan tombol di bawah agar pesan
          terkirim langsung ke <strong>{profileIdentity.email}</strong>.
        </p>

        <dl className="contact-form-summary">
          <div>
            <dt>Email pengirim</dt>
            <dd>{email.trim()}</dd>
          </div>
          <div>
            <dt>Topik</dt>
            <dd>{topic}</dd>
          </div>
          {name.trim() ? (
            <div>
              <dt>Nama / Institusi</dt>
              <dd>{name.trim()}</dd>
            </div>
          ) : null}
          <div>
            <dt>Pesan</dt>
            <dd>{message.trim()}</dd>
          </div>
        </dl>

        <div className="contact-form-card__actions">
          <a href={mailtoHref} className="button button--primary">
            Kirim lewat aplikasi email <ArrowUpRight size={15} />
          </a>
          <button type="button" className="button button--outline" onClick={handleReset}>
            <RotateCcw size={14} aria-hidden="true" /> Ubah pesan
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="contact-form-card" id="kolaborasi-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-form-card__head">
        <h3>Kirim pesan kolaborasi</h3>
        {initialEmail ? (
          <p className="contact-form-card__prefill">
            Email Anda sudah terisi otomatis dari halaman Beranda.
          </p>
        ) : (
          <p className="contact-form-card__hint">
            Isi detail singkat di bawah untuk menyusun pesan kolaborasi riset, edukasi, atau proyek.
          </p>
        )}
      </div>

      <div className="contact-form-grid">
        <div className="contact-field">
          <label htmlFor="contact-email">Email Anda</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (error) setError('');
            }}
            placeholder="nama@institusi.ac.id"
          />
        </div>

        <div className="contact-field">
          <label htmlFor="contact-name">Nama / Institusi</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Opsional, mis. Mahasiswa / Mitra Riset"
          />
        </div>
      </div>

      <div className="contact-field">
        <label htmlFor="contact-topic">Topik Diskusi</label>
        <select
          id="contact-topic"
          name="topic"
          value={topic}
          onChange={(event) => setTopic(event.target.value)}
        >
          {TOPICS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="contact-field">
        <label htmlFor="contact-message">Pesan Singkat</label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          value={message}
          onChange={(event) => {
            setMessage(event.target.value);
            if (error) setError('');
          }}
          placeholder="Ceritakan secara singkat ide kolaborasi, riset, atau agenda sesi berbagi..."
        />
      </div>

      {error ? (
        <p className="contact-form-card__error" role="alert">
          {error}
        </p>
      ) : null}

      <div className="contact-form-card__actions">
        <button type="submit" className="button button--primary">
          Siapkan pesan kolaborasi <ArrowUpRight size={15} />
        </button>
      </div>
    </form>
  );
}
