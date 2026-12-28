import type { Metadata } from "next";
import { PageIntro } from "@/components/ui/PageIntro";
import { PageShell } from "@/components/layout/PageShell";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { content } from "@/data/content";

export const metadata: Metadata = { title: "Experiência", alternates: { canonical: "/experiencia" } };

export default function ExperiencePage() {
  return <PageShell current="/experiencia"><main id="conteudo"><PageIntro label="Experiência" {...content.pages.experience} /><ExperienceSection heading={false} /></main></PageShell>;
}
