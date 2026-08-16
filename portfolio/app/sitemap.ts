import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/portfolio";
import { locales } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const homePages = locales.map((locale) => ({
    url: `${siteUrl}/${locale}`,
    lastModified: "2026-08-16",
    changeFrequency: "monthly" as const,
    priority: locale === "ja" ? 1 : 0.9,
  }));

  const casePages = locales.flatMap((locale) =>
    caseStudies.map((study) => ({
      url: `${siteUrl}/${locale}/case-studies/${study.slug}`,
      lastModified: "2026-08-16",
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  );

  return [...homePages, ...casePages];
}
