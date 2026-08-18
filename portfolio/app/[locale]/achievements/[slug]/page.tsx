import type { Metadata } from "next";
import type { Route } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchitectureFlow } from "@/components/architecture-flow";
import { achievements, getAchievement, impactMetrics, visibilityLabels } from "@/data/portfolio";
import { isLocale, locales, ui } from "@/lib/i18n";
import { languageAlternates, siteUrl } from "@/lib/site";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => achievements.map((achievement) => ({ locale, slug: achievement.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const achievement = getAchievement(slug);
  if (!achievement) return {};
  const path = `/achievements/${slug}`;
  return {
    title: achievement.title[locale],
    description: achievement.summary[locale],
    alternates: { canonical: `${siteUrl}/${locale}${path}`, languages: languageAlternates(path) },
    openGraph: { title: achievement.title[locale], description: achievement.summary[locale], url: `${siteUrl}/${locale}${path}`, images: [] },
    twitter: { card: "summary", title: achievement.title[locale], description: achievement.summary[locale], images: [] },
  };
}

export default async function AchievementPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const achievement = getAchievement(slug);
  if (!achievement) notFound();
  const labels = ui[locale];
  const metrics = impactMetrics.filter((metric) => achievement.impactIds.includes(metric.id));
  const currentIndex = achievements.findIndex((item) => item.slug === achievement.slug);
  const nextAchievement = achievements[(currentIndex + 1) % achievements.length];

  return (
    <main id="main-content" className="case-page">
      <section className="case-hero shell">
        <Link className="back-link" href={`/${locale}/achievements` as Route}><span aria-hidden="true">←</span> {labels.backToAchievements}</Link>
        <div className="case-hero-grid">
          <div>
            <p className="eyebrow">
              {achievement.kind === "professional" ? labels.professionalAchievement : labels.personalAchievement} · {visibilityLabels[achievement.visibility][locale]} · {achievement.period}
            </p>
            <h1>{achievement.title[locale]}</h1>
            <p className="lede">{achievement.summary[locale]}</p>
          </div>
          <aside className="case-disclosure"><span>{labels.disclosure}</span><p>{achievement.disclosure[locale]}</p></aside>
        </div>
        <div className="tag-list case-tags">{achievement.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
      </section>

      {metrics.length ? (
        <section className="case-impact shell" aria-label={labels.outcomes}>
          {metrics.map((metric) => <article key={metric.id}><strong>{metric.value}</strong><div><h2>{metric.label[locale]}</h2><p>{metric.detail[locale]}</p></div></article>)}
        </section>
      ) : null}

      <section className="case-section shell case-context-grid">
        <article><p className="eyebrow">01 / Context</p><h2>{labels.problem}</h2><p>{achievement.problem[locale]}</p></article>
        <article><p className="eyebrow">02 / People</p><h2>{labels.stakeholders}</h2><p>{achievement.stakeholders[locale]}</p></article>
        <article><p className="eyebrow">03 / Ownership</p><h2>{labels.role}</h2><p>{achievement.role[locale]}</p></article>
        <article><p className="eyebrow">04 / Boundaries</p><h2>{labels.constraints}</h2><ul>{achievement.constraints.map((constraint) => <li key={constraint.en}>{constraint[locale]}</li>)}</ul></article>
      </section>

      <section className="case-section section-lined">
        <div className="shell">
          <div className="section-heading"><p className="eyebrow">05 / Decisions</p><h2>{labels.decisions}</h2></div>
          <div className="decision-list">
            {achievement.decisions.map((decision, index) => (
              <article key={decision.title.en}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{decision.title[locale]}</h3><p>{decision.detail[locale]}</p><p className="tradeoff"><strong>Tradeoff:</strong> {decision.tradeoff[locale]}</p></div></article>
            ))}
          </div>
        </div>
      </section>

      <section className="case-section shell">
        <div className="section-heading"><p className="eyebrow">06 / System</p><h2>{labels.architecture}</h2></div>
        <ArchitectureFlow nodes={achievement.architecture} locale={locale} />
        <p className="architecture-note">SANITIZED SYSTEM VIEW — names and data paths are intentionally generalized.</p>
      </section>

      <section className="case-section section-muted">
        <div className="shell case-result-grid">
          <article><p className="eyebrow">07 / Run</p><h2>{labels.operations}</h2><ul className="check-list">{achievement.operations.map((item) => <li key={item.en}>{item[locale]}</li>)}</ul></article>
          <article><p className="eyebrow">08 / Result</p><h2>{labels.outcomes}</h2><ul className="check-list">{achievement.outcomes.map((item) => <li key={item.en}>{item[locale]}</li>)}</ul></article>
        </div>
      </section>

      <section className="case-section shell reflection-section">
        <div><p className="eyebrow">09 / Learn</p><h2>{labels.reflection}</h2></div>
        <div>{achievement.reflection.map((item) => <p key={item.en}>{item[locale]}</p>)}</div>
      </section>

      <section className="next-case shell">
        <span>{labels.nextAchievement}</span>
        <Link href={`/${locale}/achievements/${nextAchievement.slug}` as Route}>{nextAchievement.title[locale]} <span aria-hidden="true">↗</span></Link>
      </section>
    </main>
  );
}
