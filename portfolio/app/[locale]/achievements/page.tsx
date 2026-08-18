import type { Metadata } from "next";
import type { Route } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/reveal";
import { achievements, impactMetrics, publicBuilds, visibilityLabels } from "@/data/portfolio";
import { isLocale, locales, ui } from "@/lib/i18n";
import { languageAlternates, siteUrl } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const labels = ui[locale];
  const path = "/achievements";
  return {
    title: labels.achievements,
    description: labels.achievementIntro,
    alternates: { canonical: `${siteUrl}/${locale}${path}`, languages: languageAlternates(path) },
    openGraph: { title: labels.achievementTitle, description: labels.achievementIntro, url: `${siteUrl}/${locale}${path}` },
  };
}

export default async function AchievementsPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const labels = ui[locale];

  return (
    <main id="main-content">
      <section className="page-hero shell">
        <p className="eyebrow">{labels.achievementEyebrow}</p>
        <h1>{labels.achievementTitle}</h1>
        <p className="lede">{labels.achievementIntro}</p>
      </section>

      <Reveal as="section" className="section shell">
        <div className="section-heading">
          <p className="eyebrow">Impact</p>
          <h2>{labels.measuredOutcomes}</h2>
        </div>
        <div className="metric-grid">
          {impactMetrics.map((metric, index) => {
            const improvement = metric.chart
              ? Math.round((1 - metric.chart.after / metric.chart.before) * 100)
              : null;
            return (
              <article className="metric-card" key={metric.id}>
                <span className="card-index">0{index + 1}</span>
                <strong>{metric.value}</strong>
                <h3>{metric.label[locale]}</h3>
                {metric.chart ? (
                  <div className="comparison" aria-label={`${labels.before} ${metric.chart.before} ${metric.chart.unit}, ${labels.after} ${metric.chart.after} ${metric.chart.unit}`}>
                    <div><span>{labels.before}</span><b>{metric.chart.before} {metric.chart.unit}</b><i style={{ width: "100%" }} /></div>
                    <div><span>{labels.after}</span><b>{metric.chart.after} {metric.chart.unit}</b><i style={{ width: `${Math.max((metric.chart.after / metric.chart.before) * 100, 7)}%` }} /></div>
                    <em>{improvement}% {labels.improvement}</em>
                  </div>
                ) : null}
                <p>{metric.detail[locale]}</p>
              </article>
            );
          })}
        </div>
      </Reveal>

      <Reveal as="section" className="section section-lined">
        <div className="shell">
          <div className="section-heading"><p className="eyebrow">Work</p><h2>{labels.featuredAchievements}</h2></div>
          <div className="achievement-list">
            {achievements.map((achievement, index) => (
              <article key={achievement.slug}>
                <div className="case-meta">
                  <span>0{index + 1}</span>
                  <span>{achievement.kind === "professional" ? labels.professionalAchievement : labels.personalAchievement}</span>
                  <span>{visibilityLabels[achievement.visibility][locale]}</span>
                  <span>{achievement.period}</span>
                </div>
                <div>
                  <h3>{achievement.title[locale]}</h3>
                  <p>{achievement.summary[locale]}</p>
                  <div className="tag-list">{achievement.technologies.slice(0, 6).map((technology) => <span key={technology}>{technology}</span>)}</div>
                </div>
                <Link className="text-link" href={`/${locale}/achievements/${achievement.slug}` as Route}>
                  {labels.readAchievement} <span aria-hidden="true">↗</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="section shell" id="technical-evidence">
        <div className="section-heading split-heading">
          <div><p className="eyebrow">Selected Builds</p><h2>{labels.technicalEvidence}</h2></div>
          <p>{labels.technicalEvidenceIntro}</p>
        </div>
        <div className="project-grid">
          {publicBuilds.map((project) => (
            <article className="project-card" key={project.slug}>
              <div className="case-meta"><span>{visibilityLabels[project.visibility][locale]}</span></div>
              <h3>{project.title}</h3>
              <p>{project.description[locale]}</p>
              <p className="project-evidence">{project.evidence[locale]}</p>
              <div className="tag-list">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
              <div className="project-links">
                {project.links.map((link) => <a href={link.href} key={link.href} rel="noreferrer">{link.kind === "demo" ? labels.demo : labels.source} ↗</a>)}
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </main>
  );
}
