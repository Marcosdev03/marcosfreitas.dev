export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  problem: string;
  highlights: string[];
  stack: string[];
  cover: string;
  banner?: string;
  status: "Publicado" | "Em desenvolvimento";
  liveUrl?: string;
  repoUrl: string;
  featured: boolean;
  imageWidth: number;
  imageHeight: number;
};

export const projectFilters = [
  { value: "todos", label: "Todos" },
  { value: "publicados", label: "Publicado", status: "Publicado" },
  { value: "em-desenvolvimento", label: "Em desenvolvimento", status: "Em desenvolvimento" },
] as const;

export type ProjectFilter = (typeof projectFilters)[number]["value"];

export const projects: Project[] = [
  {
    slug: "checklist",
    title: "CheckList Web App",
    tagline: "Gestão de tarefas e processos corporativos.",
    description: "Aplicação web para organizar tarefas e acompanhar processos em uma interface simples.",
    problem: "Centralizar tarefas e processos para facilitar a visualização do trabalho em andamento.",
    highlights: ["Organização de tarefas e processos", "Acompanhamento do trabalho em uma interface web"],
    stack: ["Python", "React", "TypeScript"],
    cover: "/images/checklist-cover.svg",
    banner: "/images/checklist-banner.webp",
    status: "Publicado",
    liveUrl: "https://www.checklists.tech/",
    repoUrl: "https://github.com/Marcosdev03/projeto_checklistv03",
    featured: true,
    imageWidth: 800,
    imageHeight: 440,
  },
  {
    slug: "ecommerce-django",
    title: "E-commerce Django",
    tagline: "Loja virtual com catálogo, carrinho e autenticação.",
    description: "Plataforma de comércio eletrônico em Python e Django com catálogo de produtos, carrinho e fluxo de pedidos e acesso de usuários.",
    problem: "Organizar a jornada de compra de uma loja virtual, do catálogo à criação do pedido.",
    highlights: ["Catálogo de produtos e categorias", "Carrinho de compras e criação de pedidos", "Cadastro e acesso de usuários"],
    stack: ["Python", "Django", "SQLite", "Bootstrap"],
    cover: "/images/ecommerce-cover.svg",
    banner: "/images/ecommerce-banner.webp",
    status: "Publicado",
    liveUrl: "https://lojatech.store/",
    repoUrl: "https://github.com/Marcosdev03/E-commerce-django",
    featured: true,
    imageWidth: 800,
    imageHeight: 440,
  },
  {
    slug: "barber-hub",
    title: "Barber Hub",
    tagline: "Gestão modular para barbearias.",
    description: "Plataforma SaaS em desenvolvimento para gestão de barbearias e acompanhamento de agendas.",
    problem: "Reunir a gestão de agendas e atendimentos em uma plataforma voltada a barbearias.",
    highlights: ["Agenda e acompanhamento de atendimentos", "Módulos de gestão para barbearias", "Portal responsivo para profissionais"],
    stack: ["Python", "Django", "React", "TypeScript", "Docker"],
    cover: "/images/barber-cover.svg",
    status: "Em desenvolvimento",
    repoUrl: "https://github.com/Marcosdev03/barberhub",
    featured: false,
    imageWidth: 800,
    imageHeight: 440,
  },
];
