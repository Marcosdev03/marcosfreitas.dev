export type Experience = {
  id: string;
  title: string;
  context: string;
  period: string;
  points: string[];
};

export const experiences: Experience[] = [
  {
    id: "suporte-teknisa",
    title: "Analista de Suporte Técnico",
    context: "Teknisa · Sistemas ERP · CLT",
    period: "Set 2025 — Nov 2026",
    points: [
      "Atendimento e suporte técnico especializado a clientes de sistemas ERP.",
      "Diagnóstico de problemas em sistemas ERP com análise de logs e consultas SQL, acompanhando chamados até a solução.",
      "Documentação técnica e colaboração com equipes de desenvolvimento.",
    ],
  },
  {
    id: "qa-compass-uol",
    title: "Estagiário de QA",
    context: "Compass UOL",
    period: "Mar 2025 — Ago 2025",
    points: [
      "Execução de testes manuais, exploratórios e automatizados em projetos de software.",
      "Realização de cerca de 20 casos de teste por dia.",
      "Validação de APIs e fluxos de aplicação, com registro dos resultados e defeitos.",
      "Documentação de testes e acompanhamento de tickets com Jira e Confluence.",
    ],
  },
];

export const education = [
  { title: "Engenharia de Software", context: "Unicesumar", period: "2024 — 2028 (previsão)" },
  { title: "Análise e Desenvolvimento de Sistemas", context: "Unicesumar", period: "Conclusão prevista em mar 2027" },
];

export const featuredCertification = {
  label: "AWS Certified Cloud Practitioner (CLF-C02)",
  credentialSlug: "aws-cloud-practitioner",
} as const;
