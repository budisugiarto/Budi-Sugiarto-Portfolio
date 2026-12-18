import { InstagramSessionShowcase } from '@/components/instagram-session-showcase';
import { JournalReader } from '@/components/journal-reader';
import { PageHero } from '@/components/page-hero';

export default function Journal() {
  return (
    <main>
      <PageHero
        label="Journal · Reflections & Publications"
        title="Jurnal."
        description="Ruang refleksi personal tentang perjalanan dari SMK ke UGM, kuliah sambil bekerja, komitmen menuntaskan janji, amanah LPDP menuju NTU Singapore, serta daftar publikasi ilmiah dan materi edukasi eksternal."
        visual={
          <div className="page-hero__image page-hero__image--insight">
            <span>Reflections · Study Notes · Publications · Speaking Posters</span>
          </div>
        }
      />

      <section id="journal-list" className="shell page-section">
        <JournalReader />
      </section>

      <section id="materi-edukasi" className="shell page-section academia-publications">
        <InstagramSessionShowcase />
      </section>
    </main>
  );
}
