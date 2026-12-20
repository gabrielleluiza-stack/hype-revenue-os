/**
 * Perfis fictícios para entrar no modo demonstração (D-12). Não há senha nem segurança.
 * Os papéis seguem os papéis-modelo de docs/05-security/permission-matrix.yaml.
 */
export type DemoRole = "org_admin" | "manager" | "member" | "external_consultant";

export type DemoProfile = {
  id: string;
  name: string;
  email: string;
  jobTitle: string;
  role: DemoRole;
  roleLabel: string;
  description: string;
  /** Slugs das organizações em que o perfil é membro. */
  organizations: string[];
};

export const demoProfiles: DemoProfile[] = [
  {
    id: "demo-admin",
    name: "Marina Couto",
    email: "marina.couto@nuvemagil.example",
    jobTitle: "CEO",
    role: "org_admin",
    roleLabel: "Administradora",
    description: "Vê a empresa inteira e administra pessoas, papéis e configurações. Também é membro da Litoral Dados.",
    organizations: ["nuvem-agil", "litoral-dados"],
  },
  {
    id: "demo-manager",
    name: "Rafael Tavares",
    email: "rafael.tavares@nuvemagil.example",
    jobTitle: "Head de Vendas",
    role: "manager",
    roleLabel: "Gestor",
    description: "Conduz a reunião semanal do time comercial e acompanha o pipeline da equipe.",
    organizations: ["nuvem-agil"],
  },
  {
    id: "demo-member",
    name: "Bianca Lemos",
    email: "bianca.lemos@nuvemagil.example",
    jobTitle: "SDR",
    role: "member",
    roleLabel: "Colaboradora",
    description: "Cuida das próprias tarefas, prioridades e negócios.",
    organizations: ["nuvem-agil"],
  },
  {
    id: "demo-consultant",
    name: "Paulo Antunes",
    email: "paulo.antunes@consultoria.example",
    jobTitle: "Consultor externo",
    role: "external_consultant",
    roleLabel: "Consultor externo",
    description: "Acesso temporário de leitura para apoiar a gestão. Nunca administra a organização.",
    organizations: ["nuvem-agil"],
  },
];
