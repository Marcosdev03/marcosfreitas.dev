import { Hero } from "@/components/hero";
import { CareerHighlights } from "@/components/career-highlights";
import { ProjectsSection, ContactSection } from "@/components/sections";

export default function Home() {
  return (
    <main id="conteudo">
      <Hero />
      <CareerHighlights />
      <ProjectsSection />
      <ContactSection />
    </main>
  );
}
