import { expect, test } from "@playwright/test";

import { enterAs } from "./helpers";

/**
 * Testes que escrevem nos dados de demonstração. Rodam num projeto próprio ("escritas"),
 * em sequência e depois dos testes de leitura, para não interferir neles (playwright.config.ts).
 */
const BASE = "/app/nuvem-agil/configuracoes";
const EXEC = "/app/nuvem-agil/execucao";

test.describe("Configurações: administração altera dados", () => {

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

});

test.describe("Execução: escritas", () => {

  test("HU-EXE-07: a responsável atualiza o status; fora do rumo exige nota", async ({ page }) => {
    await enterAs(page, "Bianca");
    await page.goto(EXEC);
    await page.getByRole("link", { name: /Agendar 60 reuniões qualificadas/ }).click();
    await page.getByLabel("Status", { exact: true }).selectOption("off_track");
    await page.getByRole("button", { name: "Registrar atualização" }).click();
    await expect(page.getByText("Explique o que está fora do rumo.")).toBeVisible();
    await expect(page.getByLabel("Status", { exact: true })).toHaveValue("off_track"); // o erro não apaga o que foi escolhido
    await page.getByLabel("Nota").fill("Muitos leads adiaram para janeiro.");
    await page.getByRole("button", { name: "Registrar atualização" }).click();
    await expect(page.getByText(/registre uma issue na lista da equipe/)).toBeVisible();
    await expect(page.getByText("Muitos leads adiaram para janeiro.")).toBeVisible();
  });

  test("HU-EXE-06: o gestor cria uma prioridade do departamento", async ({ page }) => {
    await enterAs(page, "Rafael");
    await page.goto(EXEC);
    await page.getByRole("link", { name: "Nova prioridade" }).click();
    await page.getByLabel("Título").fill("Treinar o time em negociação");
    await page.getByLabel("Critério de sucesso").fill("Todo o time de Fechamento passou pelo treinamento.");
    await page.getByLabel("Responsável").selectOption({ label: "Thiago Ferraz" });
    await page.getByLabel("Nível").selectOption("department");
    await page.getByLabel("Departamento").selectOption({ label: "Comercial" });
    await page.getByRole("button", { name: "Criar prioridade" }).click();
    await expect(page.getByRole("heading", { name: "Treinar o time em negociação" })).toBeVisible();
    await expect(page.getByText("Prioridade criada.")).toBeVisible();
  });
});

test.describe("Métricas e painel semanal: escritas", () => {
  const PAINEL = "/app/nuvem-agil/execucao/painel";

  test("HU-EXE-05: lança o valor da semana e corrige com motivo, sem perder o histórico", async ({
    page,
  }) => {
    await enterAs(page, "Bianca");
    await page.goto(PAINEL);
    await page
      .getByRole("link", {
        name: /^Reuniões agendadas, Bianca Lemos, .*Lançar ou corrigir$/,
      })
      .last()
      .click();
    await expect(
      page.getByRole("heading", { name: "Lançar valor" }),
    ).toBeVisible();
    await page.getByLabel("Valor").fill("12");
    await page.getByRole("button", { name: "Lançar valor" }).click();
    await expect(page.getByText("Valor lançado.")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Corrigir valor" }),
    ).toBeVisible();

    await page.getByLabel("Valor").fill("15");
    await page.getByRole("button", { name: "Registrar correção" }).click();
    await expect(
      page.getByText("Uma correção exige motivo (RN-EXE-010)."),
    ).toBeVisible();
    await expect(page.getByLabel("Valor")).toHaveValue("15");

    await page
      .getByLabel("Motivo da correção")
      .fill("Somei as reuniões remarcadas.");
    await page.getByRole("button", { name: "Registrar correção" }).click();
    await expect(page.getByText(/Correção registrada/)).toBeVisible();
    await expect(page.getByText("Substituído")).toBeVisible();
    await expect(
      page.getByText("Motivo da correção: Somei as reuniões remarcadas."),
    ).toBeVisible();
  });

  test("HU-EXE-03: a administração cria uma métrica de fórmula e define a meta", async ({
    page,
  }) => {
    await enterAs(page, "Marina");
    await page.goto("/app/nuvem-agil/metas/nova");
    await page.getByLabel("Nome").fill("Reuniões por lead");
    await page.getByLabel("Unidade").selectOption("percent");
    await page.getByLabel("Fonte").selectOption("formula");
    await page
      .getByLabel("Métrica A")
      .selectOption({ label: "Reuniões agendadas" });
    await page.getByLabel("Métrica B").selectOption({ label: "Leads aceitos" });
    await page.getByLabel("Multiplicar o resultado por").fill("100");
    await page.getByRole("button", { name: "Criar métrica" }).click();
    await expect(
      page.getByRole("heading", { name: "Reuniões por lead" }),
    ).toBeVisible();
    await expect(page.getByText(/Métrica criada/)).toBeVisible();
    await expect(
      page.getByText("Divisão: Reuniões agendadas ÷ Leads aceitos × 100"),
    ).toBeVisible();

    await page
      .getByLabel("Para quem")
      .selectOption({ label: "Equipe: Pré-vendas" });
    await page.getByLabel("Meta por semana").fill("20");
    await page.getByRole("button", { name: "Gravar meta" }).click();
    await expect(page.getByText(/Meta gravada em \d+ semana/)).toBeVisible();
  });

  test("HU-EXE-04: o gestor adiciona uma linha ao painel da equipe; dono fora do escopo é recusado", async ({
    page,
  }) => {
    await enterAs(page, "Rafael");
    await page.goto(PAINEL);
    await page.getByRole("link", { name: "Painel de Pré-vendas" }).click();
    await expect(
      page.getByRole("heading", { name: /Painel de Pré-vendas$/ }),
    ).toBeVisible();
    await page.getByRole("link", { name: "Montar painel" }).click();
    await page.getByLabel("Métrica").selectOption({ label: "Leads aceitos" });
    await page
      .getByLabel("Sujeito")
      .selectOption({ label: "Pessoa: Bianca Lemos" });
    await page
      .getByLabel("Dono da linha")
      .selectOption({ label: "Helena Vasconcelos" });
    await page.getByRole("button", { name: "Adicionar linha" }).click();
    await expect(page.getByText(/fora do seu escopo/)).toBeVisible();
    await page
      .getByLabel("Dono da linha")
      .selectOption({ label: "Bianca Lemos" });
    await page.getByRole("button", { name: "Adicionar linha" }).click();
    await expect(page.getByText("Linha adicionada ao painel.")).toBeVisible();
    await expect(page.getByText("5 de 25 linhas")).toBeVisible();
  });
});

test.describe("Dados de demonstração", () => {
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
