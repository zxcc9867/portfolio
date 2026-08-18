import { profileLinks } from "@/lib/site";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/i18n";

export function SiteFooter({ locale }: { locale: Locale }) {
  const labels = ui[locale];

  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>{labels.footerTitle}</h2>
          <p>{labels.footerBody}</p>
        </div>
        <div className="footer-links">
          {profileLinks.map((profile) => (
            <a href={profile.href} key={profile.href} rel="noreferrer">
              {profile.platform} / {profile.label} <span aria-hidden="true">↗</span>
            </a>
          ))}
          <a href="/resume/Park_Wonjin_Resume_JA.pdf" download>
            {labels.resume} <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
      <div className="shell footer-meta">
        <span>© {new Date().getFullYear()} Wonjin Park</span>
        <span>Built with Next.js · No analytics · No contact form</span>
      </div>
    </footer>
  );
}
