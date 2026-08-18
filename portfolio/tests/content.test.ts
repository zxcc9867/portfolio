import assert from "node:assert/strict";
import test from "node:test";
import { achievements, publicBuilds } from "@/data/portfolio";
import sitemap from "@/app/sitemap";
import { validatePortfolioContent } from "@/lib/validate-content";
import { locales, ui } from "@/lib/i18n";
import { profileLinks } from "@/lib/site";

test("portfolio content passes release checks", () => {
  assert.deepEqual(validatePortfolioContent(), []);
});

test("achievement routes are unique", () => {
  const slugs = achievements.map((achievement) => achievement.slug);
  assert.equal(new Set(slugs).size, slugs.length);
});

test("sitemap contains only canonical portfolio routes", () => {
  const urls = sitemap().map((entry) => entry.url);
  assert.ok(urls.some((url) => url.endsWith("/ja/achievements")));
  assert.ok(urls.some((url) => url.endsWith("/en/certifications")));
  assert.ok(urls.some((url) => url.endsWith("/ko/achievements/market-lens")));
  assert.equal(urls.some((url) => url.includes("/case-studies")), false);
  assert.equal(urls.some((url) => url.endsWith("/projects")), false);
  assert.equal(urls.some((url) => url.endsWith("/career")), false);
});

test("private work never exposes a source link", () => {
  const leaked = publicBuilds.filter(
    (project) => ["private", "professional-sanitized"].includes(project.visibility) && project.links.some((link) => link.kind === "source"),
  );
  assert.deepEqual(leaked, []);
});

test("all locales expose the same UI translation keys", () => {
  const reference = Object.keys(ui.ja).sort();
  for (const locale of locales) assert.deepEqual(Object.keys(ui[locale]).sort(), reference);
});

test("public profile links use secure absolute URLs", () => {
  for (const profile of profileLinks) assert.equal(new URL(profile.href).protocol, "https:");
});
