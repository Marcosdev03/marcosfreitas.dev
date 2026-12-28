import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { projects } from "@/data/projects";
import { PageShell } from "@/components/layout/PageShell";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: project.title, description: project.description,
    alternates: { canonical: `/projetos/${slug}` },
    openGraph: { title: project.title, description: project.description, url: `/projetos/${slug}` },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return (
    <PageShell current="/projetos"><main id="conteudo" className="shell detail-page">
      <Link className="back-link" href="/projetos"><ArrowLeft size={16} strokeWidth={1.5} /> Todos os projetos</Link>
      <p className="section-index">PROJETO / {project.status.toUpperCase()}</p>
      <h1>{project.title}</h1>
      <p className="detail-intro">{project.tagline}</p>
      <div className="detail-cover"><Image src={project.cover} alt={`Capa de ${project.title}`} width={project.imageWidth} height={project.imageHeight} priority /></div>
      <p className="cover-caption mono">Ilustração conceitual da interface</p>
      <div className="detail-grid">
        <section><h2>Problema</h2><p>{project.problem}</p><h2>Entregas</h2><p>{project.description}</p>
          <ul>{project.highlights.map((point) => <li key={point}>{point}</li>)}</ul>
          <h2>Decisão técnica</h2><p>{project.technicalDecision}</p>
          <h2>Testes</h2><p>{project.testing.summary}</p>
          {project.testing.sourceUrl && <a className="inline-link" href={project.testing.sourceUrl} target="_blank" rel="noreferrer">Ver testes no repositório <ArrowUpRight size={15} strokeWidth={1.5} /></a>}
        </section>
        <aside className="specialty-card"><h3>Tecnologias</h3>
          <div className="tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
          <div className="project-links">
            <a href={project.repoUrl} target="_blank" rel="noreferrer" aria-label={`Repositório de ${project.title} (abre em nova aba)`}><Github size={16} strokeWidth={1.5} aria-hidden="true" /> Repositório</a>
            {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`Demo ao vivo de ${project.title} (abre em nova aba)`}>Demo ao vivo <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" /></a>}
          </div>
        </aside>
      </div>
      {project.banner && (
        <details className="original-banner">
          <summary>Ver apresentação original</summary>
          <Image src={project.banner} alt={`Apresentação original de ${project.title}`} width={1100} height={733} />
        </details>
      )}
    </main></PageShell>
  );
}
