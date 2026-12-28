export type Certification = {
  slug: string;
  title: string;
  issuer: string;
  kind: "professional" | "course" | "training";
  category: "cloud" | "qa" | "backend" | "product";
  issued: string;
  hours?: number;
  expires?: string;
  image: string;
};

const proof = (slug: string) => `/certificates/${slug}.webp`;

export const certifications: Certification[] = [
  { slug: "aws-cloud-practitioner", title: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", kind: "professional", category: "cloud", issued: "2025-08-08", expires: "2028-08-08", image: proof("aws-cloud-practitioner") },
  { slug: "aws-ai-software-quality", title: "AWS & AI for Software Quality Engineering", issuer: "AI Revolution Company", kind: "course", category: "qa", issued: "2025-08-13", hours: 400, image: proof("aws-ai-software-quality") },
  { slug: "python-projetos", title: "Python 3 do básico ao avançado com projetos reais", issuer: "Udemy", kind: "course", category: "backend", issued: "2025-01-31", hours: 141, image: proof("python-projetos") },
  { slug: "pytest", title: "Domine Pytest: Testes de Software com Python", issuer: "Udemy", kind: "course", category: "qa", issued: "2025-07-05", hours: 4, image: proof("pytest") },
  { slug: "postman", title: "Automação de testes de API com Postman + Projeto de testes", issuer: "Udemy", kind: "course", category: "qa", issued: "2025-07-05", hours: 9, image: proof("postman") },
  { slug: "robot-express", title: "Robot eXpress", issuer: "Udemy", kind: "course", category: "qa", issued: "2025-06-12", hours: 9, image: proof("robot-express") },
  { slug: "inicio-qa", title: "Início Rápido em Teste e QA", issuer: "Udemy", kind: "course", category: "qa", issued: "2025-06-12", hours: 15, image: proof("inicio-qa") },
  { slug: "preparatorio-ctfl", title: "Preparatório Certificação CTFL (ISTQB/BSTQB) v4.0", issuer: "Udemy", kind: "course", category: "qa", issued: "2025-07-07", hours: 18.5, image: proof("preparatorio-ctfl") },
  { slug: "python-iniciantes", title: "Programação Python básico para iniciantes", issuer: "Udemy", kind: "course", category: "backend", issued: "2025-05-14", hours: 2, image: proof("python-iniciantes") },
  { slug: "scrum-kanban", title: "Como fazer Metodologias Ágeis — Scrum e Kanban na Prática", issuer: "Udemy", kind: "course", category: "product", issued: "2025-03-21", hours: 3, image: proof("scrum-kanban") },
  { slug: "historias-usuarios", title: "Análise de Requisitos de Software com Histórias de Usuários", issuer: "Udemy", kind: "course", category: "product", issued: "2025-07-05", hours: 3, image: proof("historias-usuarios") },
  { slug: "mapas-mentais", title: "Como Criar e Usar Mapas Mentais Digitais", issuer: "Udemy", kind: "course", category: "product", issued: "2025-07-05", hours: 1, image: proof("mapas-mentais") },
  { slug: "aws-preparatorio-clf", title: "Certificação Amazon AWS Certified Cloud Practitioner CLF-C02", issuer: "Udemy", kind: "course", category: "cloud", issued: "2025-07-15", hours: 16.5, image: proof("aws-preparatorio-clf") },
  { slug: "aws-cloud-essentials", title: "AWS Cloud Practitioner Essentials (Português)", issuer: "AWS Training & Certification", kind: "training", category: "cloud", issued: "2025-07-18", image: proof("aws-cloud-essentials") },
  { slug: "amazon-q-business", title: "Amazon Q Business Getting Started", issuer: "AWS Training & Certification", kind: "training", category: "cloud", issued: "2025-04-02", image: proof("amazon-q-business") },
  { slug: "amazon-q-developer", title: "Amazon Q Developer Getting Started", issuer: "AWS Training & Certification", kind: "training", category: "cloud", issued: "2025-04-02", image: proof("amazon-q-developer") },
  { slug: "aws-cloud-economics", title: "AWS Partner: Cloud Economics (Português)", issuer: "AWS Training & Certification", kind: "training", category: "cloud", issued: "2025-07-21", image: proof("aws-cloud-economics") },
  { slug: "amazon-bedrock", title: "Building Generative AI Applications Using Amazon Bedrock", issuer: "AWS Training & Certification", kind: "training", category: "cloud", issued: "2025-04-03", image: proof("amazon-bedrock") },
  { slug: "aws-sales", title: "AWS Partner: Sales Accreditation (Business) (Português)", issuer: "AWS Training & Certification", kind: "training", category: "cloud", issued: "2025-07-21", image: proof("aws-sales") },
  { slug: "aws-technical", title: "AWS Partner: Accreditation (Technical) (Português)", issuer: "AWS Training & Certification", kind: "training", category: "cloud", issued: "2025-07-21", image: proof("aws-technical") },
];

export const certificateCategories = [
  { id: "backend", title: "Backend & Python" },
  { id: "qa", title: "QA & automação" },
  { id: "cloud", title: "Cloud & AWS" },
  { id: "product", title: "Produto & processos" },
] as const;

export const kindLabels = {
  professional: "Certificação profissional",
  course: "Curso de conclusão",
  training: "Treinamento",
} as const;

export function formatCredentialDate(date: string) {
  const [year, month, day] = date.split("-");
  return `${day}/${month}/${year}`;
}
