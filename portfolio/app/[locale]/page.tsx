import type { Metadata } from "next";
import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchitectureFlow } from "@/components/architecture-flow";
import {
  capabilities,
  career,
  caseStudies,
  certifications,
  deliveryLoop,
  impactMetrics,
  languages,
  publicBuilds,
  visibilityLabels,
} from "@/data/portfolio";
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
  return {
    title: labels.heroEyebrow,
    description: labels.heroIntro,
    alternates: { canonical: `${siteUrl}/${locale}`, languages: languageAlternates() },
    openGraph: { title: `Wonjin Park — ${labels.heroEyebrow}`, description: labels.heroIntro, url: `${siteUrl}/${locale}`, locale },
  };
}

export default async function LocaleHome({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const labels = ui[locale];

  return (
    <main id="main-content">
      <section className="hero shell">
        <div className="hero-copy">
          <p className="eyebrow">{labels.heroEyebrow}</p>
          <h1>{labels.heroTitle}</h1>
          <p className="lede">{labels.heroIntro}</p>
          <div className="hero-actions">
            <Link className="button button-primary" href={`/${locale}#case-studies` as Route}>
              {labels.viewCases} <span aria-hidden="true">↓</span>
            </Link>
            <a className="button button-ghost" href="/resume/Park_Wonjin_Resume_JA.pdf" download>
              {labels.resume} <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <aside className="hero-evidence" aria-label="Delivery evidence">
          <Image className="evidence-art" src="/og.png" alt="" fill priority sizes="(max-width: 1020px) 620px, 38vw" />
          <div className="evidence-topline">
            <span className="status-dot" />
            <span>AVAILABLE FOR THE NEXT FIELD PROBLEM</span>
          </div>
          <div className="evidence-command">
            <span>$ current_focus</span>
            <strong>AWS + Automation + AI Agents</strong>
          </div>
          <div className="evidence-stats">
            <div><strong>3</strong><span>sanitized case studies</span></div>
            <div><strong>4</strong><span>public selected builds</span></div>
            <div><strong>3</strong><span>working languages</span></div>
          </div>
          <p>Tokyo / Seoul time · 日本語 / 한국어 / English</p>
        </aside>
      </section>

      <section className="section shell" id="impact">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow">{labels.impactEyebrow}</p>
            <h2>{labels.impactTitle}</h2>
          </div>
          <p>{labels.impactIntro}</p>
        </div>
        <div className="metric-grid">
          {impactMetrics.map((metric, index) => (
            <article className="metric-card" key={metric.id}>
              <span className="card-index">0{index + 1}</span>
              <strong>{metric.value}</strong>
              <h3>{metric.label[locale]}</h3>
              <p>{metric.detail[locale]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-lined" id="approach">
        <div className="shell">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow">{labels.howEyebrow}</p>
              <h2>{labels.howTitle}</h2>
            </div>
            <p>{labels.howIntro}</p>
          </div>
          <ol className="delivery-loop">
            {deliveryLoop.map((item, index) => (
              <li key={item.step}>
                <span className="loop-number">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{item.step}</h3>
                  <p>{item.evidence[locale]}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section shell" id="case-studies">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow">{labels.casesEyebrow}</p>
            <h2>{labels.casesTitle}</h2>
          </div>
          <p>{labels.casesIntro}</p>
        </div>
        <div className="case-list">
          {caseStudies.map((study, index) => (
            <article className="case-card" key={study.slug}>
              <div className="case-card-main">
                <div className="case-meta">
                  <span>0{index + 1}</span>
                  <span>{visibilityLabels[study.visibility][locale]}</span>
                  <span>{study.period}</span>
                </div>
                <h3>{study.title[locale]}</h3>
                <p>{study.summary[locale]}</p>
                <div className="tag-list">
                  {study.technologies.slice(0, 6).map((technology) => <span key={technology}>{technology}</span>)}
                </div>
                <Link className="text-link" href={`/${locale}/case-studies/${study.slug}` as Route}>
                  {labels.readCase} <span aria-hidden="true">↗</span>
                </Link>
              </div>
              <ArchitectureFlow nodes={study.architecture} locale={locale} compact />
            </article>
          ))}
        </div>
      </section>

      <section className="section section-muted" id="career">
        <div className="shell">
          <div className="section-heading">
            <p className="eyebrow">{labels.careerEyebrow}</p>
            <h2>{labels.careerTitle}</h2>
          </div>
          <div className="career-layout">
            <div className="timeline">
              {career.map((item) => (
                <article key={`${item.period}-${item.title.en}`}>
                  <span className="timeline-period">{item.period}</span>
                  <div>
                    <h3>{item.title[locale]}</h3>
                    <strong>{item.company}</strong>
                    <p>{item.detail[locale]}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="capability-panel">
              <h3>{labels.capabilityTitle}</h3>
              {capabilities.map((capability) => (
                <div className="capability-group" key={capability.title}>
                  <h4>{capability.title}</h4>
                  <div className="tag-list">
                    {capability.items.map((item) => <span key={item}>{item}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="credentials">
            <h3>{labels.credentialsTitle}</h3>
            <div className="credential-grid">
              <div>
                {certifications.map((certification) => (
                  <div className="credential-row" key={certification.name}>
                    <span>{certification.issued}</span>
                    <strong>{certification.name}</strong>
                  </div>
                ))}
              </div>
              <div>
                {languages.map((language) => (
                  <div className="credential-row" key={language.name.en}>
                    <span>{language.level[locale]}</span>
                    <strong>{language.name[locale]}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section shell" id="builds">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow">{labels.buildsEyebrow}</p>
            <h2>{labels.buildsTitle}</h2>
          </div>
          <p>{labels.buildsIntro}</p>
        </div>
        <div className="build-grid">
          {publicBuilds.map((project, index) => (
            <article className="build-card" key={project.slug}>
              <div className="build-card-top">
                <span className="card-index">0{index + 1}</span>
                <span className={`visibility visibility-${project.visibility}`}>{visibilityLabels[project.visibility][locale]}</span>
              </div>
              <h3>{project.title}</h3>
              <p className="build-description">{project.description[locale]}</p>
              <p className="build-evidence">{project.evidence[locale]}</p>
              <div className="tag-list">
                {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
              </div>
              <div className="build-links">
                {project.links.map((link) => (
                  <a href={link.href} key={link.href} rel="noreferrer">
                    {link.kind === "demo" ? labels.demo : labels.source} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
