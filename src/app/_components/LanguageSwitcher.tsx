'use client';

// Language switcher (D-026, D-027): a native select with full language names (Кыргызча / Русский / English).
// Choosing a language opens the same page in that language; the choice is remembered by src/proxy.ts
// (cookie) when the new URL is requested. The native select keeps keyboard and screen-reader support and
// opens the system picker on phones. Without JavaScript, plain links in <noscript> do the same job.
import { usePathname, useRouter } from 'next/navigation';
import { useId, useTransition } from 'react';
import { isLocale, localeNames, locales, type Locale } from '@/i18n/config';

export function LanguageSwitcher({ locale, label, className }: { locale: Locale; label: string; className?: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const id = useId();
  const pathname = usePathname() || `/${locale}`;
  const segments = pathname.split('/');
  const rest = isLocale(segments[1]) ? segments.slice(2).join('/') : segments.slice(1).join('/');
  const pathFor = (target: Locale) => `/${target}${rest ? `/${rest}` : ''}`;
  const ordered = [...locales].sort(order);

  return (
    <div className={className ? `lang-select ${className}` : 'lang-select'} data-pending={pending || undefined}>
      <label className="visually-hidden" htmlFor={id}>
        {label}
      </label>
      <select
        id={id}
        className="lang-select__control"
        value={locale}
        onChange={(event) => {
          const target = event.target.value;
          if (isLocale(target) && target !== locale) {
            startTransition(() => router.push(pathFor(target)));
          }
        }}
      >
        {ordered.map((target) => (
          <option key={target} value={target} lang={target}>
            {localeNames[target]}
          </option>
        ))}
      </select>
      <noscript>
        <ul className="lang-select__fallback" aria-label={label}>
          {ordered.map((target) => (
            <li key={target}>
              <a href={pathFor(target)} hrefLang={target} lang={target} aria-current={target === locale ? 'true' : undefined}>
                {localeNames[target]}
              </a>
            </li>
          ))}
        </ul>
      </noscript>
    </div>
  );
}

// Display order requested by the owner: KY, RU, EN.
function order(a: Locale, b: Locale) {
  const rank: Record<Locale, number> = { ky: 0, ru: 1, en: 2 };
  return rank[a] - rank[b];
}
