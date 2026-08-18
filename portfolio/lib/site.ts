import type { Locale } from "@/lib/i18n";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://wonjin-park.vercel.app";

export const profileLinks = [
  { platform: "GitHub", label: "zxcc9867", href: "https://github.com/zxcc9867" },
  { platform: "GitHub", label: "TuyoTuyoEngineer", href: "https://github.com/TuyoTuyoEngineer" },
  { platform: "LinkedIn", label: "wonjin-park", href: "https://www.linkedin.com/in/wonjin-park-a9b9a8244/" },
  { platform: "Credly", label: "Badges", href: "https://www.credly.com/users/park-wonjin/badges/credly" },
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
