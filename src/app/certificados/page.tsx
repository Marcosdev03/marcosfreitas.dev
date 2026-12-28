import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { CredentialLibrary } from "@/components/credentials";
import { content } from "@/data/content";

export const metadata: Metadata = { title: "Certificados e cursos", alternates: { canonical: "/certificados" } };

export default function CertificatesPage() {
  return <main id="conteudo"><PageIntro label="Certificados" {...content.pages.certificates} /><CredentialLibrary /></main>;
}
