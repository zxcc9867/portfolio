import type { Locale } from "@/lib/i18n";

export type LocalizedText = Record<Locale, string>;

export type ProjectVisibility =
  | "public"
  | "private"
  | "professional-sanitized"
  | "lab";

export type AchievementKind = "professional" | "personal";

export interface ExternalLink {
  label: LocalizedText;
  href: string;
  kind: "source" | "demo" | "profile" | "resume" | "reference";
}

export interface ImpactMetric {
  id: string;
  value: string;
  label: LocalizedText;
  detail: LocalizedText;
  chart?: { before: number; after: number; unit: string };
}

export interface ArchitectureNode {
  label: LocalizedText;
  detail?: LocalizedText;
}

export interface Decision {
  title: LocalizedText;
  detail: LocalizedText;
  tradeoff: LocalizedText;
}

export interface AchievementDetail {
  slug: string;
  kind: AchievementKind;
  visibility: ProjectVisibility;
  title: LocalizedText;
  kicker: LocalizedText;
  summary: LocalizedText;
  period: string;
  technologies: string[];
  problem: LocalizedText;
  stakeholders: LocalizedText;
  constraints: LocalizedText[];
  role: LocalizedText;
  decisions: Decision[];
  architecture: ArchitectureNode[];
  operations: LocalizedText[];
  outcomes: LocalizedText[];
  reflection: LocalizedText[];
  disclosure: LocalizedText;
  impactIds: string[];
}

export interface ProjectCard {
  slug: string;
  visibility: ProjectVisibility;
  title: string;
  description: LocalizedText;
  evidence: LocalizedText;
  technologies: string[];
  links: ExternalLink[];
}

export interface Certification {
  name: string;
  issued: string;
  issuer: "AWS" | "Google Cloud";
}
