import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { StackSection } from "@/components/sections";
import { content } from "@/data/content";

export const metadata: Metadata = { title: "Stack", alternates: { canonical: "/stack" } };

export default function StackPage() {
  return <main id="conteudo"><PageIntro label="Stack" {...content.pages.stack} /><StackSection heading={false} /></main>;
}
