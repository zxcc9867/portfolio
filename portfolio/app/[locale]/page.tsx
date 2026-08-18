import type { Metadata } from "next";
import type { Route } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/reveal";
import { capabilities, career, deliveryLoop } from "@/data/portfolio";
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
    title: labels.about,
    description: labels.heroIntro,
    alternates: { canonical: `${siteUrl}/${locale}`, languages: languageAlternates() },
    openGraph: {
      title: `Wonjin Park — ${labels.heroEyebrow}`,
      description: labels.heroIntro,
      url: `${siteUrl}/${locale}`,
      locale,
    },
  };
}

export default async function LocaleHome({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const labels = ui[locale];
  const currentRole = career[0];

  return (
    <main id="main-content">
      <section className="hero shell">
        <div className="hero-copy">
          <p className="hero-name">Wonjin Park <span>朴源辰</span></p>
          <p className="eyebrow">{labels.heroEyebrow}</p>
          <h1>{labels.heroTitle}</h1>
          <p className="lede">{labels.heroIntro}</p>
          <div className="tag-list hero-skills">
            {capabilities.map((capability) => <span key={capability.title}>{capability.title}</span>)}
          </div>
          <div className="hero-actions">
            <Link className="button button-primary" href={`/${locale}/achievements` as Route}>
              {labels.viewAchievements} <span aria-hidden="true">↗</span>
            </Link>
            <a className="button button-ghost" href="/resume/Park_Wonjin_Resume_JA.pdf" download>
              {labels.resume} <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <aside className="profile-card" aria-label={labels.profileEyebrow}>
          <div className="profile-monogram" aria-hidden="true">WP</div>
          <p className="eyebrow">{labels.profileEyebrow}</p>
          <dl>
            <div><dt>{labels.profileRole}</dt><dd>{currentRole.title[locale]}</dd></div>
            <div><dt>{labels.profileFocus}</dt><dd>AWS · Automation · AI Agents</dd></div>
            <div><dt>{labels.profileLocation}</dt><dd>{labels.profileLocationValue}</dd></div>
            <div><dt>{labels.profileLanguages}</dt><dd>{labels.profileLanguagesValue}</dd></div>
          </dl>
        </aside>
      </section>

      <Reveal as="section" className="section section-lined" id="about">
        <div className="shell about-grid">
          <div className="section-heading">
            <p className="eyebrow">{labels.aboutEyebrow}</p>
            <h2>{labels.aboutTitle}</h2>
          </div>
          <p className="about-copy">{labels.aboutIntro}</p>
        </div>
      </Reveal>

      <Reveal as="section" className="section shell" id="career">
        <div className="section-heading split-heading">
          <div><p className="eyebrow">Career</p><h2>{labels.careerSectionTitle}</h2></div>
          <p>{labels.careerTitle}</p>
        </div>
        <div className="career-layout">
          <ol className="timeline">
            {career.map((item) => (
              <li key={`${item.period}-${item.title.en}`}>
                <span>{item.period}</span>
                <div><h3>{item.title[locale]}</h3><p className="timeline-company">{item.company}</p><p>{item.detail[locale]}</p></div>
              </li>
            ))}
          </ol>
          <div className="capability-panel">
            <p className="eyebrow">Capability</p>
            <h2>{labels.capabilitiesSectionTitle}</h2>
            <div className="capability-grid">
              {capabilities.map((capability) => (
                <article key={capability.title}>
                  <h3>{capability.title}</h3>
                  <ul>{capability.items.map((item) => <li key={item}>{item}</li>)}</ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="section section-muted" id="approach">
        <div className="shell">
          <div className="section-heading split-heading">
            <div><p className="eyebrow">{labels.howEyebrow}</p><h2>{labels.howTitle}</h2></div>
            <p>{labels.howIntro}</p>
          </div>
          <ol className="delivery-loop">
            {deliveryLoop.map((item, index) => (
              <li key={item.step}>
                <span className="loop-number">{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{item.step}</h3><p>{item.evidence[locale]}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>

      <Reveal as="section" className="section shell">
        <div className="cta-band">
          <div><p className="eyebrow">Next</p><h2>{labels.achievementTitle}</h2></div>
          <div className="hero-actions">
            <Link className="button button-primary" href={`/${locale}/achievements` as Route}>{labels.viewAchievements} ↗</Link>
            <Link className="button button-ghost" href={`/${locale}/certifications` as Route}>{labels.viewCertifications} ↗</Link>
          </div>
        </div>
      </Reveal>
    </main>
  );
}
