"use client";

import { useState } from "react";
import { projects, type Project } from "@/data/projects";
import { ProjectCard } from "./project-card";

type Filter = "Todos" | Project["status"];
const filters: Filter[] = ["Todos", "Publicado", "Em desenvolvimento"];

export function ProjectBrowser() {
  const [filter, setFilter] = useState<Filter>("Todos");
  const visible = filter === "Todos" ? projects : projects.filter((project) => project.status === filter);
  return (
    <>
      <div className="project-filters" role="group" aria-label="Filtrar projetos por estado">
        {filters.map((item) => (
          <button key={item} type="button" className="filter-button" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>
        ))}
      </div>
      <p className="sr-only" role="status">{visible.length} {visible.length === 1 ? "projeto exibido" : "projetos exibidos"}</p>
      <div className="bento-grid">
        {visible.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} standalone />)}
      </div>
    </>
  );
}
