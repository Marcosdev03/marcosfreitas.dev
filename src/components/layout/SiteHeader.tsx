import Link from "next/link";
import { Github, Menu } from "lucide-react";
import { navigation, type NavigationPath } from "@/data/content";
import { profile } from "@/data/profile";
import { Brand } from "./Brand";
import { ThemeToggle } from "../ui/ThemeToggle";

export function SiteHeader({ current }: { current: NavigationPath }) {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Brand />
        <nav className="main-nav" aria-label="Navegação principal">
          {navigation.map(({ label, href }) => <Link key={href} href={href} aria-current={current === href ? "page" : undefined}>{label}</Link>)}
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <a className="github-button" href={profile.github} target="_blank" rel="noreferrer"><Github size={17} strokeWidth={1.5} /> <span>GitHub</span></a>
          <details className="mobile-menu">
            <summary className="icon-button" aria-label="Menu de navegação"><Menu size={19} strokeWidth={1.5} /></summary>
            <nav aria-label="Navegação móvel">
              {navigation.map(({ label, href }) => <a key={href} href={href} aria-current={current === href ? "page" : undefined}>{label}</a>)}
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
