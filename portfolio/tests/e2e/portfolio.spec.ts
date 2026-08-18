import { expect, test } from "@playwright/test";

test("root redirects to the Japanese about page with four primary links", async ({ page }, testInfo) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/ja$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("クラウド基盤");
  if (testInfo.project.name === "mobile-chromium") await page.getByRole("button", { name: "メニュー" }).click();
  const navigation = page.getByRole("navigation", { name: "Primary" });
  await expect(navigation.getByRole("link", { name: "自己紹介", exact: true })).toBeVisible();
  await expect(navigation.getByRole("link", { name: "実績", exact: true })).toBeVisible();
  await expect(navigation.getByRole("link", { name: "資格", exact: true })).toBeVisible();
  await expect(navigation.getByRole("link", { name: /履歴書 PDF/ })).toBeVisible();
  await expect(navigation.getByRole("link", { name: /ケーススタディ|公開プロジェクト|経歴/ })).toHaveCount(0);
});

test("language switch preserves the current achievement path", async ({ page }) => {
  await page.goto("/ja/achievements/aws-sandbox-self-service");
  await page.getByRole("link", { name: "한국어" }).click();
  await expect(page).toHaveURL(/\/ko\/achievements\/aws-sandbox-self-service$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("AWS Sandbox");
});

test("private achievement exposes outcomes without a source action", async ({ page }) => {
  await page.goto("/en/achievements/market-lens");
  await expect(page.getByRole("heading", { name: "Outcomes" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Source/i })).toHaveCount(0);
});

test("legacy routes redirect to the new information architecture", async ({ page }) => {
  await page.goto("/ja/case-studies/aws-sandbox-self-service");
  await expect(page).toHaveURL(/\/ja\/achievements\/aws-sandbox-self-service$/);
  await page.goto("/ja/case-studies");
  await expect(page).toHaveURL(/\/ja\/achievements$/);
  await page.goto("/ja/career");
  await expect(page).toHaveURL(/\/ja#career$/);
  await page.goto("/ja/projects");
  await expect(page).toHaveURL(/\/ja\/achievements#technical-evidence$/);
});

test("certifications and working languages are visible", async ({ page }) => {
  await page.goto("/en/certifications");
  await expect(page.getByText("AWS Certified Solutions Architect – Professional")).toBeVisible();
  await expect(page.getByText("Korean", { exact: true })).toBeVisible();
  await expect(page.getByText("Japanese", { exact: true })).toBeVisible();
  await expect(page.locator("#certifications").getByText("English", { exact: true })).toBeVisible();
});

test("resume is downloadable and identified as Japanese", async ({ page }) => {
  await page.goto("/ja");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("link", { name: /履歴書 PDF（日本語）/ }).first().click();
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
  await expect(navigation.getByRole("link", { name: "Achievements", exact: true })).toBeVisible();
});
