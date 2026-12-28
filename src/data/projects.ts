export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  problem: string;
  highlights: string[];
  technicalDecision: string;
  testing: { label: string; summary: string; status: "Parcial" | "Pendente" | "Não informado"; sourceUrl?: string };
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
    tagline: "Acompanhamento de tarefas e progresso em um painel por usuário.",
    description: "Aplicação com interface React e API Django REST para cadastrar tarefas, acompanhar sua conclusão e consultar indicadores semanais.",
    problem: "Dar a cada usuário uma visão das tarefas pendentes, concluídas e da atividade recente.",
    highlights: ["API para criar, consultar e atualizar tarefas", "Painel com totais e percentual de conclusão"],
    technicalDecision: "A API separa a interface React da lógica em Django REST Framework. O painel calcula indicadores no backend e reutiliza resultados em cache por usuário.",
    testing: {
      status: "Parcial", label: "Django · rotas",
      summary: "Há testes Django de resolução de rotas. Os fluxos de tarefas ainda precisam de cobertura adicional.",
      sourceUrl: "https://github.com/Marcosdev03/projeto_checklistv03/blob/producao/backend/checklist_project/tests.py",
    },
    stack: ["Python", "Django REST", "React", "TypeScript", "Docker"],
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
    tagline: "Jornada de compra com produtos, variações e carrinho por sessão.",
    description: "Loja em Django com catálogo por categoria, variações de produtos, carrinho e registro de pedidos.",
    problem: "Organizar a seleção de produtos e suas variações até a criação de um pedido.",
    highlights: ["Catálogo de produtos e categorias", "Carrinho de compras e criação de pedidos", "Cadastro e acesso de usuários"],
    technicalDecision: "O projeto separa catálogo, carrinho e pedidos em aplicações Django. O carrinho usa a sessão para manter os itens durante a navegação.",
    testing: { status: "Pendente", label: "Suíte de negócio pendente", summary: "Os arquivos de testes dos aplicativos ainda estão sem casos implementados." },
    stack: ["Python", "Django", "SQLite", "Docker"],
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
    technicalDecision: "A arquitetura e as decisões de implementação estão em evolução durante o desenvolvimento.",
    testing: { status: "Não informado", label: "Não documentados", summary: "Cobertura de testes ainda não documentada no portfólio." },
    stack: ["Python", "Django", "React", "TypeScript", "Docker"],
    cover: "/images/barber-cover.svg",
    status: "Em desenvolvimento",
    repoUrl: "https://github.com/Marcosdev03/barberhub",
    featured: false,
    imageWidth: 800,
    imageHeight: 440,
  },
];
