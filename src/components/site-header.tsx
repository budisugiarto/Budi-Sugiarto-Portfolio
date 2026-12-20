'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { SiteNav } from '@/components/site-nav';
import { navigation } from '@/data/navigation';

export function SiteHeader() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const mobileMenuRef = useRef<HTMLDetailsElement>(null);
  const isHome = pathname === '/';
  const isAbout = pathname === '/about';

  useEffect(() => {
    mobileMenuRef.current?.removeAttribute('open');
  }, [pathname]);

  useEffect(() => {
    const updateHeader = () => {
      const heroSelector = isHome ? '.home-hero' : isAbout ? '.about-hero-stage' : null;
      const heroElement = heroSelector ? document.querySelector<HTMLElement>(heroSelector) : null;
      const headerHeight = document.querySelector<HTMLElement>('.site-header')?.offsetHeight ?? 0;
      const hasLeftHero =
        !heroElement || heroElement.getBoundingClientRect().bottom <= headerHeight;

      setIsScrolled(window.scrollY > 24 && (!heroSelector || hasLeftHero));
    };

    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
    return () => window.removeEventListener('scroll', updateHeader);
  }, [isHome, isAbout]);

  return (
    <header
      className={`site-header ${isScrolled ? 'site-header--scrolled' : ''} ${isHome ? 'site-header--home' : ''} ${isAbout ? 'site-header--about-glass' : ''}`}
    >
      <div className="shell site-header__inner">
        <Link href="/" className="brand">Budi Sugiarto</Link>
        <SiteNav className="site-nav" />
        <details ref={mobileMenuRef} className="mobile-menu">
          <summary aria-label="Buka menu">
            <Menu size={19} />
          </summary>
          <nav aria-label="Navigasi seluler">
            {navigation.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                onClick={() => mobileMenuRef.current?.removeAttribute('open')}
              >
                {label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
