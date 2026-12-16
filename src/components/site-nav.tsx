'use client';

import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navigation } from '@/data/navigation';

export function SiteNav({ className }: { className?: string }) {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef(new Map<string, HTMLAnchorElement>());
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, visible: false });
  const isRouteActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
  const activeHref = navigation.find(([, href]) => isRouteActive(href))?.[1] ?? null;
  const highlightedHref = hoveredHref ?? activeHref;

  const updateIndicator = useCallback(() => {
    const nav = navRef.current;
    const link = highlightedHref ? linkRefs.current.get(highlightedHref) : undefined;

    if (!nav || !link) {
      setIndicator((current) => current.visible ? { ...current, visible: false } : current);
      return;
    }

    setIndicator({ left: link.offsetLeft, width: link.offsetWidth, visible: true });
  }, [highlightedHref]);

  useLayoutEffect(() => {
    updateIndicator();

    const nav = navRef.current;
    if (!nav) return;

    const observer = new ResizeObserver(updateIndicator);
    observer.observe(nav);
    return () => observer.disconnect();
  }, [updateIndicator]);

  return (
    <nav
      ref={navRef}
      className={className}
      aria-label="Navigasi utama"
      onPointerLeave={() => setHoveredHref(null)}
      onBlurCapture={(event) => {
        const nextTarget = event.relatedTarget;
        if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
          setHoveredHref(null);
        }
      }}
    >
      {navigation.map(([label, href]) => {
        const active = isRouteActive(href);
        const highlighted = highlightedHref === href;

        return (
          <Link
            key={href}
            ref={(node) => {
              if (node) linkRefs.current.set(href, node);
              else linkRefs.current.delete(href);
            }}
            href={href}
            aria-current={active ? 'page' : undefined}
            data-highlighted={highlighted ? '' : undefined}
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') setHoveredHref(href);
            }}
            onFocus={() => setHoveredHref(href)}
          >
            {label}
          </Link>
        );
      })}
      <span
        className="site-nav__indicator"
        aria-hidden="true"
        style={{
          width: indicator.width,
          transform: `translate3d(${indicator.left}px, -50%, 0)`,
          opacity: indicator.visible ? 1 : 0,
        }}
      />
    </nav>
  );
}
