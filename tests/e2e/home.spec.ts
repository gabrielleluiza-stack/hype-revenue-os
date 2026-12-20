import { expect, test } from "@playwright/test";

test("a página inicial abre em português e mostra a configuração local", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.getByRole("heading", { level: 1, name: "Hype Revenue OS" })).toBeVisible();
  await expect(page.getByTestId("data-source")).toContainText("demo");
  await expect(page.getByTestId("terminology")).toContainText("neutral");
});

test("a página não tem rolagem horizontal", async ({ page }) => {
  await page.goto("/");
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});
