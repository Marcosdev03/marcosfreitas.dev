export type Project = {
  slug: string;
  title: string;
  summary: string;
  context: string;
  problem: string;
  highlights: string[];
  stack: string[];
  cover: string;
  banner?: string;
  status: "Publicado" | "Em desenvolvimento";
  repository?: string;
  demo?: string;
  imageWidth: number;
  imageHeight: number;
};

export const projects: Project[] = [
  {
    slug: "checklist",
    title: "CheckList Web App",
    summary: "Gestão de tarefas e processos em uma aplicação web simples e organizada.",
    context: "O CheckList reúne tarefas e processos em uma interface web para facilitar a organização e o acompanhamento do trabalho.",
    problem: "Centralizar tarefas e processos para facilitar a visualização do trabalho em andamento.",
    highlights: ["Organização de tarefas e processos", "Acompanhamento do trabalho em uma interface web"],
    stack: ["Python", "React", "TypeScript"],
    cover: "/images/checklist-cover.svg",
    banner: "/images/checklist-banner.webp",
    status: "Publicado",
    repository: "https://github.com/Marcosdev03/projeto_checklistv03",
    demo: "https://www.checklists.tech/",
    imageWidth: 800,
    imageHeight: 440,
  },
  {
    slug: "ecommerce-django",
    title: "E-commerce Django",
    summary: "Loja virtual em Django com catálogo de produtos, carrinho e fluxo de pedidos.",
    context: "Uma plataforma de comércio eletrônico construída com Python e Django para organizar a jornada de compra.",
    problem: "Organizar a jornada de compra de uma loja virtual, do catálogo à criação do pedido.",
    highlights: ["Catálogo de produtos e categorias", "Carrinho de compras e criação de pedidos", "Cadastro e acesso de usuários"],
    stack: ["Python", "Django", "SQLite", "Bootstrap"],
    cover: "/images/ecommerce-cover.svg",
    banner: "/images/ecommerce-banner.webp",
    status: "Publicado",
    repository: "https://github.com/Marcosdev03/E-commerce-django",
    demo: "https://lojatech.store/",
    imageWidth: 800,
    imageHeight: 440,
  },
  {
    slug: "barber-hub",
    title: "Barber Hub",
    summary: "Plataforma SaaS modular para gestão de barbearias e acompanhamento de agendas.",
    context: "O Barber Hub está em desenvolvimento como uma plataforma de gestão para barbearias, com módulos para diferentes necessidades do estabelecimento e um portal responsivo para profissionais.",
    problem: "Reunir a gestão de agendas e atendimentos em uma plataforma voltada a barbearias.",
    highlights: ["Agenda e acompanhamento de atendimentos", "Módulos de gestão para barbearias", "Portal responsivo para profissionais"],
    stack: ["Python", "Django", "React", "TypeScript", "Docker"],
    cover: "/images/barber-cover.svg",
    status: "Em desenvolvimento",
    repository: "https://github.com/Marcosdev03/barberhub",
    imageWidth: 800,
    imageHeight: 440,
  },
];
