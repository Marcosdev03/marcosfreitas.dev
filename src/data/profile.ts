export const profile = {
  name: "Marcos Freitas",
  brand: "Marcos Freitas Dev",
  site: "https://marcosfreitas.dev",
  email: "sdfreitas7@gmail.com",
  github: "https://github.com/Marcosdev03",
  linkedin: "https://www.linkedin.com/in/marcos-freitas-dev/",
  version: "1.0.0",
  status: "Portfólio profissional",
  headlineLead: "Engenharia de Software,",
  headlineEnd: "Backend &",
  headlineAccent: "Cloud.",
  introduction: "Sou Marcos Freitas, desenvolvedor backend com Python e Django, com experiência em suporte ERP e QA na Compass UOL. Sou AWS Certified Cloud Practitioner.",
} as const;

export const specialties = [
  {
    title: "Backend & Desenvolvimento",
    description: "Aplicações web, regras de negócio e integração entre serviços.",
    items: ["Python", "Django", "APIs REST", "SQL", "PostgreSQL"],
    icon: "backend",
  },
  {
    title: "Qualidade & Automação",
    description: "Validação de fluxos e práticas de testes ao longo do desenvolvimento.",
    items: ["QA", "Testes automatizados", "Critérios de aceitação"],
    icon: "quality",
  },
  {
    title: "Infraestrutura & Cloud",
    description: "Ambientes de execução, entrega contínua e serviços em nuvem.",
    items: ["Linux", "Docker", "CI/CD", "AWS"],
    icon: "cloud",
  },
] as const;
