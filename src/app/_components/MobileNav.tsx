'use client';

// Mobile navigation (D-025, D-026): a small client component for the burger menu only (under 1024px).
// Accessible disclosure: aria-expanded/aria-controls, Escape closes and returns focus, the page behind
// is not scrollable while open, the menu closes on link selection, route change or a wide viewport.
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { NavLink } from '@/content/sections';

type Labels = { open: string; close: string; primary: string };

export function MobileNav({ links, labels }: { links: NavLink[]; labels: Labels }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const pathname = usePathname();

  const close = useCallback((returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  }, []);

  // Close when the route changes (render-time state adjustment, no effect needed).
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.classList.add('menu-open');
    firstLinkRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close(true);
    };
    const wide = window.matchMedia('(min-width: 1024px)');
    const onWide = () => wide.matches && close(false);

    document.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      root.classList.remove('menu-open');
      document.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [open, close]);

  if (links.length === 0) return null;

  return (
    <div className="mobile-nav">
      <button
        ref={buttonRef}
        type="button"
        className="burger"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? labels.close : labels.open}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="burger__line" aria-hidden="true" />
        <span className="burger__line" aria-hidden="true" />
      </button>
      <nav id="mobile-menu" className="mobile-menu" data-open={open} aria-label={labels.primary} inert={!open}>
        <ul className="mobile-menu__list">
          {links.map((link, i) => (
            <li key={link.href}>
              <Link
                ref={i === 0 ? firstLinkRef : undefined}
                className="mobile-menu__link"
                href={link.href}
                onClick={() => close(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
