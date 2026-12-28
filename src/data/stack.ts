export type StackDomain = {
  id: "backend" | "quality" | "cloud";
  title: string;
  description: string;
  items: string[];
};

export const stack: StackDomain[] = [
  {
    id: "backend",
    title: "Backend & Dados",
    description: "Aplicações web, regras de negócio, integração e persistência de dados.",
    items: ["Python", "Django", "API REST", "SQL", "PostgreSQL", "MySQL", "MongoDB", "JavaScript", "HTML/CSS"],
  },
  {
    id: "quality",
    title: "QA & Automação",
    description: "Testes de aplicações e APIs, documentação e acompanhamento de defeitos.",
    items: ["Robot Framework", "Selenium", "Pytest", "Postman", "Testes manuais", "Testes exploratórios", "Jira", "Confluence"],
  },
  {
    id: "cloud",
    title: "Cloud, Infra & Agilidade",
    description: "Ambientes Linux, serviços em nuvem e colaboração em equipes ágeis.",
    items: ["AWS", "Linux", "Docker", "Git", "GitHub", "Scrum", "Kanban"],
  },
];
