import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/data/projects";
import { MotionCard } from "./motion-card";

export function ProjectCard({ project, index, standalone = false }: { project: Project; index: number; standalone?: boolean }) {
  const Title = standalone ? "h2" : "h3";
  return (
    <MotionCard className={`project-card project-${index + 1}`}>
      <div className="project-cover">
        <Image src={project.cover} alt="" width={project.imageWidth} height={project.imageHeight} sizes="(max-width: 700px) 100vw, 55vw" priority={index === 0} />
      </div>
      <div className="project-body">
        <div className="project-title-row">
          <Title>{project.title}</Title>
          {project.status === "Em desenvolvimento" && <span className="small-badge"><span className="status-dot" />Em desenvolvimento</span>}
        </div>
        <p>{project.summary}</p>
        <div className="tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
        <div className="project-links">
          <Link href={`/projetos/${project.slug}`} aria-label={`Estudo do projeto ${project.title}`}>Estudo do projeto <ArrowRight size={15} strokeWidth={1.5} /></Link>
          {project.repository && <a href={project.repository} target="_blank" rel="noreferrer"><Github size={15} strokeWidth={1.5} /> Repositório</a>}
          {project.demo ? (
            <a href={project.demo} target="_blank" rel="noreferrer">Demo ao vivo <ArrowUpRight size={15} strokeWidth={1.5} /></a>
          ) : null}
        </div>
      </div>
    </MotionCard>
  );
}
