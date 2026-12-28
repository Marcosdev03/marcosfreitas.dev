import type { Metadata } from "next";
import { PageIntro } from "@/components/ui/PageIntro";
import { PageShell } from "@/components/layout/PageShell";
import { ContactSection } from "@/components/sections/ContactSection";
import { content } from "@/data/content";

export const metadata: Metadata = { title: "Contato", alternates: { canonical: "/contato" } };

export default function ContactPage() {
  return <PageShell current="/contato"><main id="conteudo"><PageIntro label="Contato" {...content.pages.contact} /><ContactSection heading={false} /></main></PageShell>;
}
