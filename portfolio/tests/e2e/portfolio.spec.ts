import { expect, test } from "@playwright/test";

test("root redirects to the Japanese portfolio", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/ja$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("クラウド基盤");
});

test("language switch preserves the current case-study path", async ({ page }) => {
  await page.goto("/ja/case-studies/aws-sandbox-self-service");
  await page.getByRole("link", { name: "한국어" }).click();
  await expect(page).toHaveURL(/\/ko\/case-studies\/aws-sandbox-self-service$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("AWS Sandbox");
});

test("case study exposes outcomes without a private source action", async ({ page }) => {
  await page.goto("/en/case-studies/market-lens");
  await expect(page.getByRole("heading", { name: "Outcomes" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Source/i })).toHaveCount(0);
});

test("resume is downloadable", async ({ page }) => {
  await page.goto("/ja");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("link", { name: "履歴書 PDF" }).first().click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("Park_Wonjin_Resume_JA.pdf");
});

test("mobile menu is keyboard reachable", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile-chromium", "mobile-only interaction");
  await page.goto("/en");
  const menu = page.getByRole("button", { name: "Menu" });
  await menu.focus();
  await expect(menu).toBeFocused();
  await menu.press("Enter");
  const navigation = page.getByRole("navigation", { name: "Primary" });
  await expect(navigation).toBeVisible();
  await expect(navigation.getByRole("link", { name: "Case studies", exact: true })).toBeVisible();
});
