import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { JournalReader } from '@/components/journal-reader';
import { PageHero } from '@/components/page-hero';

export default function Journal() {
  return (
    <main>
      <PageHero
        label="Journal · Reflections & Publications"
        title="Jurnal."
        description="Ruang refleksi personal tentang perjalanan dari SMK ke UGM, kuliah sambil bekerja, komitmen menuntaskan janji, amanah LPDP menuju NTU Singapore, serta daftar publikasi ilmiah dan kemanusiaan."
        visual={
          <div className="page-hero__image page-hero__image--insight">
            <span>Reflections · Study Notes · Publications · Ongoing Logbook</span>
          </div>
        }
      >
        <a href="#journal-list" className="button button--primary">
          Baca catatan &amp; publikasi <ArrowUpRight size={16} />
        </a>
        <Link href="/contribution" className="button button--outline">
          My Contribution Blueprint
        </Link>
      </PageHero>

      <section id="journal-list" className="shell page-section academia-publications">
        <JournalReader />
      </section>
    </main>
  );
}
