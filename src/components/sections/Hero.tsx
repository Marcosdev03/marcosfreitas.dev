import Link from "next/link";
import { Download, Github, ArrowRight, Headset, ArrowUpRight } from "lucide-react";
import { Monogram } from "../layout/Brand";
import { profile } from "@/data/profile";
import { content } from "@/data/content";

export function Hero() {
  return (
    <section className="hero bg-dot-grid" aria-labelledby="hero-title">
      <div className="shell hero-inner">
        <div className="hero-copy">
          <p className="status-pill"><span className="status-dot" />{profile.status}</p>
          <h1 id="hero-title">{profile.headlineLead}<br /><span>{profile.headlineAccent}</span></h1>
          <p className="hero-intro">{profile.introduction}</p>
          <Link className="hero-experience-link" href="/experiencia#suporte-teknisa">
            <Headset size={18} strokeWidth={1.5} aria-hidden="true" />
            Analista de Suporte Técnico · Teknisa
            <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
          </Link>
          <div className="hero-actions">
            <Link className="button primary" href="/projetos">{content.hero.projects} <ArrowRight size={18} strokeWidth={1.5} /></Link>
            <a className="button secondary" href={profile.cvUrl} download><Download size={17} strokeWidth={1.5} /> {content.hero.cv}</a>
            <a className="button secondary" href={profile.github} target="_blank" rel="noreferrer"><Github size={17} strokeWidth={1.5} /> {content.hero.github}</a>
          </div>
        </div>
        <div className="hero-identity" aria-hidden="true">
          <div className="identity-frame">
            <span className="frame-cross tl">+</span><span className="frame-cross tr">+</span>
            <Monogram className="identity-mark" />
            <span className="frame-cross bl">+</span><span className="frame-cross br">+</span>
          </div>
          <div className="identity-caption"><span>MF / MONOGRAMA</span><span>45°</span></div>
        </div>
      </div>
    </section>
  );
}
