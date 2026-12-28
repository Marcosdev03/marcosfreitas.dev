import type { Metadata } from "next";
import { PageIntro } from "@/components/ui/PageIntro";
import { PageShell } from "@/components/layout/PageShell";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { projectFilters } from "@/data/projects";
import { content } from "@/data/content";

export const metadata: Metadata = { title: "Projetos", alternates: { canonical: "/projetos" } };

export default async function ProjectsPage({ searchParams }: { searchParams: Promise<{ estado?: string | string[] }> }) {
  const { estado } = await searchParams;
  const filter = projectFilters.find((item) => item.value === estado)?.value ?? "todos";
  return <PageShell current="/projetos"><main id="conteudo"><PageIntro label="Projetos" {...content.pages.projects} /><ProjectsSection heading={false} filter={filter} /></main></PageShell>;
}
