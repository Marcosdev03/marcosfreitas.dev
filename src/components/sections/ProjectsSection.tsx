import Link from "next/link";
import { projects, projectFilters, type ProjectFilter } from "@/data/projects";
import { content } from "@/data/content";
import { ProjectCard } from "../ui/ProjectCard";

export function ProjectsSection({ heading = true, featuredOnly = false, filter }: { heading?: boolean; featuredOnly?: boolean; filter?: ProjectFilter }) {
  const selected = projectFilters.find((item) => item.value === filter);
  const visible = projects.filter((project) => {
    if (featuredOnly && !project.featured) return false;
    return !selected || !("status" in selected) || project.status === selected.status;
  });
  return (
    <section id="projetos" className="section shell" aria-labelledby={heading ? "projects-title" : undefined} aria-label={heading ? undefined : "Projetos"}>
      {heading && <div className="section-heading">
        <div><p className="section-index">{content.projects.index}</p><h2 id="projects-title">{content.projects.title}</h2></div>
        <p>{content.projects.caption}</p>
      </div>}
      {filter && <nav className="project-filters" aria-label="Filtrar projetos por estado">
        {projectFilters.map((item) => <Link key={item.value} className="filter-button" href={item.value === "todos" ? "/projetos" : `/projetos?estado=${item.value}`} scroll={false} aria-current={filter === item.value ? "page" : undefined}>{item.label}</Link>)}
      </nav>}
      <div className="bento-grid">
        {visible.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} standalone={!heading} />)}
      </div>
    </section>
  );
}
