export const navigation = [
  { label: "Projetos", href: "/projetos" },
  { label: "Experiência", href: "/experiencia" },
  { label: "Stack", href: "/stack" },
  { label: "Certificados", href: "/certificados" },
  { label: "Contato", href: "/contato" },
] as const;

export type NavigationPath = "/" | (typeof navigation)[number]["href"];

export const content = {
  hero: { projects: "Ver Projetos", cv: "Baixar CV", github: "GitHub" },
  projects: {
    index: "01 / PROJETOS",
    title: "Projetos em destaque",
    caption: "Produtos e aplicações com foco em problemas reais.",
  },
  stack: { index: "03 / STACK", title: "Stack & especialidades" },
  experience: { index: "02 / EXPERIÊNCIA", title: "Experiência & trajetória", education: "Formação", certifications: "Certificações" },
  contact: {
    index: "04 / CONTATO",
    title: "Vamos conversar?",
    caption: "Recrutadores e conexões técnicas, será um prazer conversar sobre oportunidades.",
  },
  footer: { top: "Voltar ao topo" },
  pages: {
    projects: { title: "Projetos", caption: "Estudos de caso, tecnologias e links para conhecer cada aplicação." },
    experience: { title: "Experiência & trajetória", caption: "Experiência profissional, formação e atuação em qualidade de software." },
    stack: { title: "Stack & especialidades", caption: "Tecnologias organizadas por domínio de engenharia." },
    certificates: { title: "Certificados e cursos", caption: "Credenciais profissionais e estudos complementares, organizados por área." },
    contact: { title: "Vamos conversar?", caption: "Entre em contato para oportunidades em suporte, QA e desenvolvimento backend." },
  },
} as const;
