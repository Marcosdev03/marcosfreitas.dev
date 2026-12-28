import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { ProjectsSection } from "@/components/sections";
import { content } from "@/data/content";

export const metadata: Metadata = { title: "Projetos", alternates: { canonical: "/projetos" } };

export default function ProjectsPage() {
  return <main id="conteudo"><PageIntro label="Projetos" {...content.pages.projects} /><ProjectsSection heading={false} filterable /></main>;
}
