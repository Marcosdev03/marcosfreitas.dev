import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { ContactSection } from "@/components/sections";
import { content } from "@/data/content";

export const metadata: Metadata = { title: "Contato", alternates: { canonical: "/contato" } };

export default function ContactPage() {
  return <main id="conteudo"><PageIntro label="Contato" {...content.pages.contact} /><ContactSection heading={false} /></main>;
}
