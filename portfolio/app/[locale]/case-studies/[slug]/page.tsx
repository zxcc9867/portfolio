import { notFound, redirect } from "next/navigation";
import { achievements, getAchievement } from "@/data/portfolio";
import { isLocale, locales } from "@/lib/i18n";

export function generateStaticParams() {
  return locales.flatMap((locale) => achievements.map((achievement) => ({ locale, slug: achievement.slug })));
}

export default async function LegacyCaseStudy({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !getAchievement(slug)) notFound();
  redirect(`/${locale}/achievements/${slug}`);
}
