import type { Locale } from "@/lib/i18n";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://wonjin-park.vercel.app";

export const profileLinks = [
  { label: "zxcc9867", href: "https://github.com/zxcc9867" },
  { label: "TuyoTuyoEngineer", href: "https://github.com/TuyoTuyoEngineer" },
] as const;

export function languageAlternates(path = "") {
  const suffix = path.startsWith("/") ? path : `/${path}`;
  return {
    ja: `${siteUrl}/ja${suffix === "/" ? "" : suffix}`,
    ko: `${siteUrl}/ko${suffix === "/" ? "" : suffix}`,
    en: `${siteUrl}/en${suffix === "/" ? "" : suffix}`,
    "x-default": `${siteUrl}/ja${suffix === "/" ? "" : suffix}`,
  };
}

export function localizedPath(locale: Locale, path = "") {
  return `/${locale}${path ? `/${path.replace(/^\//, "")}` : ""}`;
}
