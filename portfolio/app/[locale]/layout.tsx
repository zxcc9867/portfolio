import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { PageTransition } from "@/components/page-transition";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { isLocale, locales, ui } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";
import "../globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

const themeScript = `(() => {
  try {
    const saved = localStorage.getItem("portfolio-theme");
    const preferred = matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    document.documentElement.dataset.theme = saved || preferred;
  } catch (_) {}
})();`;

type Props = Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Wonjin Park | Cloud Engineer", template: "%s | Wonjin Park" },
  description:
    "Cloud Engineer building toward Forward Deployed Engineering through AWS, automation, AI agents, and full-stack delivery.",
  openGraph: {
    type: "website",
    siteName: "Wonjin Park Portfolio",
    images: [{ url: "/og.png", alt: "Wonjin Park — Cloud Engineer building toward Forward Deployed Engineering" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const labels = ui[locale];

  return (
    <html lang={locale} suppressHydrationWarning>
      <Script id="portfolio-theme-init" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: themeScript }} />
      <body className={`${sans.variable} ${mono.variable}`}>
        <a className="skip-link" href="#main-content">
          {labels.skip}
        </a>
        <SiteHeader locale={locale} />
        <PageTransition>{children}</PageTransition>
        <SiteFooter locale={locale} />
      </body>
    </html>
  );
}
