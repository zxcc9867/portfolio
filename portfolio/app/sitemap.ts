import type { MetadataRoute } from "next";
import { achievements } from "@/data/portfolio";
import { locales } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const homePages = locales.map((locale) => ({
    url: `${siteUrl}/${locale}`,
    lastModified: "2026-08-18",
    changeFrequency: "monthly" as const,
    priority: locale === "ja" ? 1 : 0.9,
  }));

  const indexPages = locales.flatMap((locale) => ["achievements", "certifications"].map((path) => ({
    url: `${siteUrl}/${locale}/${path}`,
    lastModified: "2026-08-18",
    changeFrequency: "monthly" as const,
    priority: 0.9,
  })));

  const achievementPages = locales.flatMap((locale) =>
    achievements.map((achievement) => ({
      url: `${siteUrl}/${locale}/achievements/${achievement.slug}`,
      lastModified: "2026-08-18",
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  );

  return [...homePages, ...indexPages, ...achievementPages];
}
