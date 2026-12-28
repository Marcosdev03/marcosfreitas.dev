import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function PageIntro({ title, caption, label }: { title: string; caption: string; label: string }) {
  return (
    <div className="shell page-intro">
      <nav className="breadcrumbs" aria-label="Navegação estrutural">
        <Link href="/">Início</Link><ChevronRight size={14} strokeWidth={1.5} aria-hidden="true" /><span aria-current="page">{label}</span>
      </nav>
      <h1>{title}</h1>
      <p>{caption}</p>
    </div>
  );
}
