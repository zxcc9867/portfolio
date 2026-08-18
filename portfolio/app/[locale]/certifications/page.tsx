import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/reveal";
import { certifications, languages } from "@/data/portfolio";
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
  const path = "/certifications";
  return {
    title: labels.credentialsTitle,
    description: labels.certificationsIntro,
    alternates: { canonical: `${siteUrl}/${locale}${path}`, languages: languageAlternates(path) },
    openGraph: { title: labels.credentialsTitle, description: labels.certificationsIntro, url: `${siteUrl}/${locale}${path}` },
  };
}

export default async function CertificationsPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const labels = ui[locale];

  return (
    <main id="main-content">
      <section className="section shell" id="certifications">
        <div className="section-heading">
          <p className="eyebrow">{labels.certificationsEyebrow}</p>
          <h1>{labels.credentialsTitle}</h1>
          <p>{labels.certificationsIntro}</p>
        </div>
        <Reveal className="credential-grid">
          <div>
            {certifications.map((certification) => (
              <div className="credential-row" key={certification.name}>
                <span>{certification.issued}</span>
                <strong>{certification.name}</strong>
              </div>
            ))}
            <a className="text-link" href="https://www.credly.com/users/park-wonjin/badges/credly" rel="noreferrer">
              {labels.credlyLink} <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div>
            {languages.map((language) => (
              <div className="credential-row" key={language.name.en}>
                <span>{language.level[locale]}</span>
                <strong>{language.name[locale]}</strong>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </main>
  );
}
