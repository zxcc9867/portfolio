import { caseStudies, impactMetrics, publicBuilds } from "@/data/portfolio";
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
  const caseSlugs = new Set<string>();
  const impactIds = new Set(impactMetrics.map((metric) => metric.id));

  for (const metric of impactMetrics) {
    checkLocalized(metric.label, `impact.${metric.id}.label`, errors);
    checkLocalized(metric.detail, `impact.${metric.id}.detail`, errors);
  }

  for (const study of caseStudies) {
    if (caseSlugs.has(study.slug)) errors.push(`duplicate case-study slug: ${study.slug}`);
    caseSlugs.add(study.slug);
    checkLocalized(study.title, `case.${study.slug}.title`, errors);
    checkLocalized(study.summary, `case.${study.slug}.summary`, errors);
    checkLocalized(study.problem, `case.${study.slug}.problem`, errors);
    checkLocalized(study.stakeholders, `case.${study.slug}.stakeholders`, errors);
    checkLocalized(study.role, `case.${study.slug}.role`, errors);
    checkLocalized(study.disclosure, `case.${study.slug}.disclosure`, errors);
    study.constraints.forEach((item, index) => checkLocalized(item, `case.${study.slug}.constraints.${index}`, errors));
    study.decisions.forEach((decision, index) => {
      checkLocalized(decision.title, `case.${study.slug}.decisions.${index}.title`, errors);
      checkLocalized(decision.detail, `case.${study.slug}.decisions.${index}.detail`, errors);
      checkLocalized(decision.tradeoff, `case.${study.slug}.decisions.${index}.tradeoff`, errors);
    });
    study.architecture.forEach((node, index) => {
      checkLocalized(node.label, `case.${study.slug}.architecture.${index}.label`, errors);
      if (node.detail) checkLocalized(node.detail, `case.${study.slug}.architecture.${index}.detail`, errors);
    });
    study.operations.forEach((item, index) => checkLocalized(item, `case.${study.slug}.operations.${index}`, errors));
    study.outcomes.forEach((item, index) => checkLocalized(item, `case.${study.slug}.outcomes.${index}`, errors));
    study.reflection.forEach((item, index) => checkLocalized(item, `case.${study.slug}.reflection.${index}`, errors));
    for (const impactId of study.impactIds) {
      if (!impactIds.has(impactId)) errors.push(`case.${study.slug} references unknown impact: ${impactId}`);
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

  const serialized = JSON.stringify({ caseStudies, publicBuilds });
  for (const forbidden of ["movie-site", "AI-Agent-Dev", "Stock-Dashboard"]) {
    if (serialized.includes(forbidden)) errors.push(`forbidden repository identifier is public: ${forbidden}`);
  }

  return errors;
}
