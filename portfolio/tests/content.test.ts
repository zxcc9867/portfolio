import assert from "node:assert/strict";
import test from "node:test";
import { caseStudies, publicBuilds } from "@/data/portfolio";
import { validatePortfolioContent } from "@/lib/validate-content";

test("portfolio content passes release checks", () => {
  assert.deepEqual(validatePortfolioContent(), []);
});

test("case-study routes are unique", () => {
  const slugs = caseStudies.map((study) => study.slug);
  assert.equal(new Set(slugs).size, slugs.length);
});

test("private work never exposes a source link", () => {
  const leaked = publicBuilds.filter(
    (project) => ["private", "professional-sanitized"].includes(project.visibility) && project.links.some((link) => link.kind === "source"),
  );
  assert.deepEqual(leaked, []);
});
