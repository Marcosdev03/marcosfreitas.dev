import type { Metadata } from "next";
import { PageIntro } from "@/components/ui/PageIntro";
import { PageShell } from "@/components/layout/PageShell";
import { StackSection } from "@/components/sections/StackSection";
import { content } from "@/data/content";

export const metadata: Metadata = { title: "Stack", alternates: { canonical: "/stack" } };

export default function StackPage() {
  return <PageShell current="/stack"><main id="conteudo"><PageIntro label="Stack" {...content.pages.stack} /><StackSection heading={false} /></main></PageShell>;
}
