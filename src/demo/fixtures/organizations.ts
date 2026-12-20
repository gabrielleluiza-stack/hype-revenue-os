/**
 * Organizações fictícias do modo demonstração (D-12).
 * Duas organizações, para provar o isolamento: um perfil que não pertence à segunda não a enxerga.
 */
export type DemoOrganization = {
  id: string;
  slug: string;
  name: string;
  segment: string;
  headcount: number;
};

export const demoOrganizations: DemoOrganization[] = [
  {
    id: "0b7a6f3e-1c1d-4b8e-9a51-2f6a1d0c0001",
    slug: "nuvem-agil",
    name: "Nuvem Ágil Software",
    segment: "SaaS B2B de gestão de projetos",
    headcount: 26,
  },
  {
    id: "0b7a6f3e-1c1d-4b8e-9a51-2f6a1d0c0002",
    slug: "litoral-dados",
    name: "Litoral Dados",
    segment: "SaaS B2B de análise de dados",
    headcount: 9,
  },
];
