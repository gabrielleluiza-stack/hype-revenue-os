import { expect, test } from "@playwright/test";

import { enterAs, expectNoHorizontalScroll } from "./helpers";

const BASE = "/app/nuvem-agil/configuracoes";

test("todo membro vê o diretório; dados completos seguem o papel (ADR-005)", async ({ page }) => {
  await enterAs(page, "Bianca");
  await page.goto(`${BASE}/pessoas`);
  await expect(page.getByRole("heading", { name: /Pessoas \(\d+\)/ })).toBeVisible();
  await expect(page.getByRole("link", { name: "Nova pessoa" })).toHaveCount(0);
  await expectNoHorizontalScroll(page);

  await page.getByRole("link", { name: /^Bianca Lemos/ }).click();
  await expect(page.getByText("bianca.lemos@nuvemagil.example")).toBeVisible();

  await page.goto(`${BASE}/pessoas`);
  await page.getByRole("link", { name: /^Diego Martins/ }).click();
  await expect(page.getByText(/E-mail e datas de vínculo ficam visíveis só/)).toBeVisible();
});

test("o gestor vê os dados completos da linha de gestão, e de mais ninguém", async ({ page }) => {
  await enterAs(page, "Rafael");
  await page.goto(`${BASE}/pessoas`);
  await page.getByRole("link", { name: /^Bianca Lemos/ }).click();
  await expect(page.getByText("bianca.lemos@nuvemagil.example")).toBeVisible();
  await page.goto(`${BASE}/pessoas`);
  await page.getByRole("link", { name: /^Helena Vasconcelos/ }).click();
  await expect(page.getByText(/E-mail e datas de vínculo ficam visíveis só/)).toBeVisible();
});

test("telas fora do papel respondem 404", async ({ page }) => {
  await enterAs(page, "Bianca");
  for (const path of ["pessoas/nova", "registro", "pessoas/00000000-0000-4000-8000-000000000000"]) {
    const response = await page.goto(`${BASE}/${path}`);
    expect(response?.status(), path).toBe(404);
  }
  await page.goto(BASE);
  await expect(page.getByRole("link", { name: "Registro de alterações" })).toHaveCount(0);
});

test("pessoa de outra organização responde 404 mesmo para quem é membro das duas", async ({ page }) => {
  await enterAs(page, "Marina");
  await page.goto("/app/litoral-dados/configuracoes/pessoas");
  await page.getByRole("link", { name: /^Roberta Alves/ }).click();
  await page.waitForURL(/\/pessoas\/[0-9a-f-]{36}$/);
  const litoralUrl = new URL(page.url());
  const response = await page.goto(litoralUrl.pathname.replace("litoral-dados", "nuvem-agil"));
  expect(response?.status()).toBe(404);
});

test("a matriz de papéis mostra os quatro papéis e o aviso de MFA", async ({ page }) => {
  await enterAs(page, "Paulo");
  await page.goto(`${BASE}/papeis`);
  for (const name of ["Administração", "Gestão", "Colaborador(a)", "Consultoria externa"])
    await expect(page.locator("thead").getByRole("columnheader", { name })).toBeVisible();
  await expect(page.getByText(/exigem verificação em duas etapas/)).toBeVisible();
  await expect(page.getByRole("button", { name: "Salvar" })).toHaveCount(0);
  await expectNoHorizontalScroll(page);
});

test.describe("administração altera dados (só no desktop, em sequência)", () => {
  test.describe.configure({ mode: "serial" });
  test.beforeEach(({}, info) => test.skip(info.project.name !== "desktop", "Escreve nos dados: roda uma vez só."));

  test("cadastra e edita uma pessoa, e a mudança aparece no registro", async ({ page }) => {
    await enterAs(page, "Marina");
    await page.goto(`${BASE}/pessoas`);
    await page.getByRole("link", { name: "Nova pessoa" }).click();

    await page.getByRole("button", { name: "Cadastrar pessoa" }).click();
    await expect(page.getByText("Use de 2 a 120 caracteres.")).toBeVisible();

    await page.getByLabel("Nome completo").fill("Teresa Quintana");
    await page.getByLabel("E-mail de trabalho").fill("teresa.quintana@nuvemagil.example");
    await page.getByLabel("Departamento").selectOption({ label: "Comercial" });
    await page.getByLabel("Gestor(a)").selectOption({ label: "Rafael Tavares" });
    await page.getByRole("button", { name: "Cadastrar pessoa" }).click();
    await expect(page.getByRole("heading", { name: "Teresa Quintana" })).toBeVisible();
    await expect(page.getByText("Pessoa cadastrada.")).toBeVisible();

    await page.getByLabel("Situação").selectOption("on_leave");
    await page.getByRole("button", { name: "Salvar alterações" }).click();
    await expect(page.getByText("Alterações salvas.")).toBeVisible();

    await page.goto(`${BASE}/registro`);
    await expect(page.getByText(/Marina Couto\s+criou pessoa/)).toBeVisible();
    await expect(page.getByText(/Marina Couto\s+alterou pessoa/)).toBeVisible();
  });

  test("cria equipe e inclui pessoa", async ({ page }) => {
    await enterAs(page, "Marina");
    await page.goto(`${BASE}/estrutura`);
    await page.getByLabel("Nome", { exact: true }).last().fill("Parcerias");
    await page.locator("#team-dep").selectOption({ label: "· Comercial" });
    await page.getByRole("button", { name: "Criar equipe" }).click();
    await expect(page.getByText("Equipe criada.")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Parcerias", level: 4 })).toBeVisible();

    await page.getByLabel("Incluir em Parcerias").selectOption({ label: "Diego Martins" });
    await page.locator("form").filter({ has: page.getByLabel("Incluir em Parcerias") }).getByRole("button", { name: "Incluir" }).click();
    await expect(page.getByRole("button", { name: "Retirar Diego Martins de Parcerias" })).toBeVisible();
  });

  test("não deixa a organização sem administração", async ({ page }) => {
    await enterAs(page, "Marina");
    await page.goto(`${BASE}/papeis`);
    await page.getByLabel("Papel de Marina Couto").selectOption({ label: "Colaborador(a)" });
    await page.getByRole("listitem").filter({ hasText: "Marina Couto" }).getByRole("button", { name: "Salvar" }).click();
    await expect(page.getByText(/precisa de ao menos uma pessoa na Administração/)).toBeVisible();
  });

  test("reiniciar os dados volta ao estado inicial", async ({ page }) => {
    await enterAs(page, "Marina");
    await page.goto(`${BASE}/dados-demo`);
    await page.getByRole("button", { name: "Reiniciar dados de demonstração" }).click();
    await page.getByRole("dialog").getByRole("button", { name: "Reiniciar" }).click();
    await expect(page.getByText("Dados reiniciados.")).toBeVisible();
    await page.goto(`${BASE}/pessoas`);
    await expect(page.getByRole("link", { name: /^Teresa Quintana/ })).toHaveCount(0);
  });
});
