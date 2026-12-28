import type { Metadata } from "next";
import { PageIntro } from "@/components/ui/PageIntro";
import { PageShell } from "@/components/layout/PageShell";
import { CredentialLibrary } from "@/components/sections/Credentials";
import { content } from "@/data/content";

export const metadata: Metadata = { title: "Certificados e cursos", alternates: { canonical: "/certificados" } };

export default function CertificatesPage() {
  return <PageShell current="/certificados"><main id="conteudo"><PageIntro label="Certificados" {...content.pages.certificates} /><CredentialLibrary /></main></PageShell>;
}
