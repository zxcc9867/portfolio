"use client";

import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { isLocale, locales, ui } from "@/lib/i18n";

export default function LocaleNotFound() {
  const pathname = usePathname();
  const maybeLocale = pathname.split("/")[1] ?? "";
  const locale = isLocale(maybeLocale) ? maybeLocale : locales[0];
  const labels = ui[locale];

  return (
    <main className="not-found shell">
      <p className="eyebrow">404 / Not Found</p>
      <h1>{labels.unavailable}</h1>
      <Link className="button button-primary" href={`/${locale}` as Route}>
        {labels.goHome}
      </Link>
    </main>
  );
}
