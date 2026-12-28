import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { ExperienceSection } from "@/components/sections";
import { content } from "@/data/content";

export const metadata: Metadata = { title: "Experiência", alternates: { canonical: "/experiencia" } };

export default function ExperiencePage() {
  return <main id="conteudo"><PageIntro label="Experiência" {...content.pages.experience} /><ExperienceSection heading={false} /></main>;
}
