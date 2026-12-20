import { expect, type Page } from "@playwright/test";

export const PUBLIC_PAGES = [
  "/",
  "/produto",
  "/para-empresas-de-software",
  "/metodologia",
  "/precos",
  "/implementacao",
  "/contato",
  "/privacidade",
  "/entrar",
  "/entrar/recuperar",
];

export const MODULE_PATHS = ["", "execucao", "metas", "crm", "tarefas", "performance", "carteiras", "automacoes", "agentes", "configuracoes"];

export async function expectNoHorizontalScroll(page: Page) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
}

/** Entra no modo demonstração com o perfil pelo primeiro nome. */
export async function enterAs(page: Page, firstName: string) {
  await page.goto("/entrar");
  await page.getByRole("button", { name: `Entrar como ${firstName}` }).click();
  await page.waitForURL(/\/app$/);
}
