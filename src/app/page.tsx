import { HomeHero } from '@/components/home-hero';
import { HomeMetrics } from '@/components/home-metrics';
import { HomeAbout } from '@/components/home-about';
import { HomeContact } from '@/components/home-contact';

export default function Home() {
  return (
    <main>
      <HomeHero />
      <HomeMetrics />
      <HomeAbout />
      <HomeContact />
    </main>
  );
}