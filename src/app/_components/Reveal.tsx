'use client';

// Scroll reveal (D-025): fades `[data-reveal]` blocks in once as they enter the viewport.
// Content is visible without JavaScript and with prefers-reduced-motion; blocks already on screen at load
// are never hidden, so nothing flashes. Uses opacity/transform only (see globals.css).
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

export function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

    const items = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)'));
    const below = items.filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.95);
    items.filter((el) => !below.includes(el)).forEach((el) => el.classList.add('is-visible'));
    if (below.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    below.forEach((el) => {
      el.classList.add('reveal-pending');
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
