"use client";

import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { localeNames, locales, type Locale, ui } from "@/lib/i18n";

type Props = { locale: Locale };

function pathForLocale(pathname: string, target: Locale) {
  const segments = pathname.split("/");
  if (locales.includes(segments[1] as Locale)) segments[1] = target;
  else segments.splice(1, 0, target);
  return segments.join("/") || `/${target}`;
}

export function SiteHeader({ locale }: Props) {
  const labels = ui[locale];
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  function toggleTheme() {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("portfolio-theme", next);
  }

  return (
    <header className="site-header">
      <div className="header-inner shell">
        <Link className="wordmark" href={`/${locale}` as Route} aria-label={`${labels.home} — Wonjin Park`} onClick={() => setOpen(false)}>
          <span>WP</span>
          <small>Cloud → Field</small>
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="primary-navigation"
          aria-label={open ? labels.close : labels.menu}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>

        <nav className={open ? "primary-nav is-open" : "primary-nav"} id="primary-navigation" aria-label="Primary">
          {[
            { href: `/${locale}`, label: labels.about, exact: true },
            { href: `/${locale}/achievements`, label: labels.achievements },
            { href: `/${locale}/certifications`, label: labels.certifications },
          ].map((item) => (
            <Link
              className={(item.exact ? pathname === item.href : pathname.startsWith(item.href)) ? "is-active" : undefined}
              href={item.href as Route}
              key={item.href}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <a className="nav-resume" href="/resume/Park_Wonjin_Resume_JA.pdf" download>
            {labels.resume}
          </a>
        </nav>

        <div className="header-tools">
          <div className="locale-switcher" aria-label="Language">
            {locales.map((item) => (
              <Link
                className={item === locale ? "is-active" : undefined}
                href={pathForLocale(pathname, item) as Route}
                hrefLang={item}
                key={item}
                onClick={() => setOpen(false)}
              >
                <span className="locale-short">{item.toUpperCase()}</span>
                <span className="sr-only">{localeNames[item]}</span>
              </Link>
            ))}
          </div>
          <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={labels.theme} title={labels.theme}>
            <span className="theme-icon-dark" aria-hidden="true">☼</span>
            <span className="theme-icon-light" aria-hidden="true">◐</span>
          </button>
        </div>
      </div>
    </header>
  );
}
