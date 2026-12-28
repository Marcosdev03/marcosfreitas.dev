import { PageShell } from "@/components/layout/PageShell";
import { Hero } from "@/components/sections/Hero";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { StackSection } from "@/components/sections/StackSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <PageShell current="/">
    <main id="conteudo">
      <Hero />
      <ProjectsSection featuredOnly />
      <ExperienceSection />
      <StackSection />
      <ContactSection />
    </main>
    </PageShell>
  );
}
