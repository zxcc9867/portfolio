import { achievements, impactMetrics, publicBuilds } from "@/data/portfolio";
import { locales } from "@/lib/i18n";
import type { LocalizedText } from "@/types/portfolio";

function checkLocalized(value: LocalizedText, path: string, errors: string[]) {
  for (const locale of locales) {
    if (!value[locale]?.trim()) errors.push(`${path}.${locale} is missing`);
  }
}

function checkUrl(href: string, path: string, errors: string[]) {
  try {
    const url = new URL(href);
    if (!(["http:", "https:"] as string[]).includes(url.protocol)) errors.push(`${path} uses unsupported protocol`);
  } catch {
    errors.push(`${path} is not a valid URL`);
  }
}

export function validatePortfolioContent() {
  const errors: string[] = [];
  const achievementSlugs = new Set<string>();
  const impactIds = new Set(impactMetrics.map((metric) => metric.id));

  for (const metric of impactMetrics) {
    checkLocalized(metric.label, `impact.${metric.id}.label`, errors);
    checkLocalized(metric.detail, `impact.${metric.id}.detail`, errors);
  }

  for (const achievement of achievements) {
    if (achievementSlugs.has(achievement.slug)) errors.push(`duplicate achievement slug: ${achievement.slug}`);
    achievementSlugs.add(achievement.slug);
    checkLocalized(achievement.title, `achievement.${achievement.slug}.title`, errors);
    checkLocalized(achievement.summary, `achievement.${achievement.slug}.summary`, errors);
    checkLocalized(achievement.problem, `achievement.${achievement.slug}.problem`, errors);
    checkLocalized(achievement.stakeholders, `achievement.${achievement.slug}.stakeholders`, errors);
    checkLocalized(achievement.role, `achievement.${achievement.slug}.role`, errors);
    checkLocalized(achievement.disclosure, `achievement.${achievement.slug}.disclosure`, errors);
    achievement.constraints.forEach((item, index) => checkLocalized(item, `achievement.${achievement.slug}.constraints.${index}`, errors));
    achievement.decisions.forEach((decision, index) => {
      checkLocalized(decision.title, `achievement.${achievement.slug}.decisions.${index}.title`, errors);
      checkLocalized(decision.detail, `achievement.${achievement.slug}.decisions.${index}.detail`, errors);
      checkLocalized(decision.tradeoff, `achievement.${achievement.slug}.decisions.${index}.tradeoff`, errors);
    });
    achievement.architecture.forEach((node, index) => {
      checkLocalized(node.label, `achievement.${achievement.slug}.architecture.${index}.label`, errors);
      if (node.detail) checkLocalized(node.detail, `achievement.${achievement.slug}.architecture.${index}.detail`, errors);
    });
    achievement.operations.forEach((item, index) => checkLocalized(item, `achievement.${achievement.slug}.operations.${index}`, errors));
    achievement.outcomes.forEach((item, index) => checkLocalized(item, `achievement.${achievement.slug}.outcomes.${index}`, errors));
    achievement.reflection.forEach((item, index) => checkLocalized(item, `achievement.${achievement.slug}.reflection.${index}`, errors));
    for (const impactId of achievement.impactIds) {
      if (!impactIds.has(impactId)) errors.push(`achievement.${achievement.slug} references unknown impact: ${impactId}`);
    }
  }

  const buildSlugs = new Set<string>();
  for (const project of publicBuilds) {
    if (buildSlugs.has(project.slug)) errors.push(`duplicate build slug: ${project.slug}`);
    buildSlugs.add(project.slug);
    checkLocalized(project.description, `build.${project.slug}.description`, errors);
    checkLocalized(project.evidence, `build.${project.slug}.evidence`, errors);
    for (const link of project.links) {
      checkUrl(link.href, `build.${project.slug}.${link.kind}`, errors);
      if (["private", "professional-sanitized"].includes(project.visibility) && link.kind === "source") {
        errors.push(`non-public project exposes source: ${project.slug}`);
      }
    }
  }

  const serialized = JSON.stringify({ achievements, publicBuilds });
  for (const forbidden of ["movie-site", "AI-Agent-Dev", "Stock-Dashboard"]) {
    if (serialized.includes(forbidden)) errors.push(`forbidden repository identifier is public: ${forbidden}`);
  }

  return errors;
}
