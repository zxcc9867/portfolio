import { validatePortfolioContent } from "@/lib/validate-content";

const errors = validatePortfolioContent();

if (errors.length) {
  console.error(errors.map((error) => `- ${error}`).join("\n"));
  process.exitCode = 1;
} else {
  console.log("Portfolio content validation passed.");
}
