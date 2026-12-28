import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";

export default function NotFound() {
  return <PageShell current="/"><main id="conteudo" className="shell detail-page">
    <p className="section-index">404 / PÁGINA NÃO ENCONTRADA</p>
    <h1>Página não encontrada</h1>
    <Link className="inline-link" href="/">Voltar ao início</Link>
  </main></PageShell>;
}
