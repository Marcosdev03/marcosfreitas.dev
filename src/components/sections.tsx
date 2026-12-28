import { Cloud, FlaskConical, Layers3, ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { projects } from "@/data/projects";
import { specialties, profile } from "@/data/profile";
import { experiences, education } from "@/data/experience";
import Link from "next/link";
import { CredentialSpotlight } from "./credentials";
import { ProjectCard } from "./project-card";
import { CopyEmail } from "./copy-email";
import { content } from "@/data/content";
import { ProjectBrowser } from "./project-browser";

const specialtyIcons = { backend: Layers3, quality: FlaskConical, cloud: Cloud };

export function ProjectsSection({ heading = true, filterable = false }: { heading?: boolean; filterable?: boolean }) {
  return (
    <section id="projetos" className="section shell" aria-labelledby={heading ? "projects-title" : undefined} aria-label={heading ? undefined : "Projetos"}>
      {heading && <div className="section-heading">
        <div><p className="section-index">{content.projects.index}</p><h2 id="projects-title">{content.projects.title}</h2></div>
        <p>{content.projects.caption}</p>
      </div>}
      {filterable ? <ProjectBrowser /> : <div className="bento-grid">
        {projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
      </div>}
    </section>
  );
}

export function StackSection({ heading = true }: { heading?: boolean }) {
  return (
    <section id="stack" className="section section-line" aria-labelledby={heading ? "stack-title" : undefined} aria-label={heading ? undefined : "Stack técnica"}>
      <div className="shell">
        {heading && <div className="section-heading">
          <div><p className="section-index">{content.stack.index}</p><h2 id="stack-title">{content.stack.title}</h2></div>
        </div>}
        <div className="specialty-grid">
          {specialties.map((item) => {
            const Icon = specialtyIcons[item.icon];
            return (
              <article className="specialty-card" key={item.title}>
                <span className="specialty-icon"><Icon size={21} strokeWidth={1.5} /></span>
                <h3>{item.title}</h3><p>{item.description}</p>
                <div className="tags">{item.items.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ExperienceSection({ heading = true }: { heading?: boolean }) {
  const Title = heading ? "h3" : "h2";
  return (
    <section id="experiencia" className="section shell" aria-labelledby={heading ? "experience-title" : undefined} aria-label={heading ? undefined : "Experiência profissional"}>
      {heading && <div className="section-heading">
        <div><p className="section-index">{content.experience.index}</p><h2 id="experience-title">{content.experience.title}</h2></div>
      </div>}
      <div className="timeline">
        {experiences.map((item) => (
          <article className="timeline-item" key={item.title}>
            <span className="timeline-dot" aria-hidden="true" />
            <div className="timeline-content">
              <p className="mono">{item.period}</p>
              <Title>{item.title}</Title><p className="timeline-context">{item.context}</p>
              <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
      <div className="credentials-grid">
        <section className="specialty-card">
          <Title>{content.experience.education}</Title>
          {education.map((item) => (
            <div className="credential" key={item.title}>
              <strong>{item.title}</strong><p>{item.context}</p><span className="mono">{item.period}</span>
            </div>
          ))}
        </section>
        <section className="specialty-card">
          <Title>{content.experience.certifications}</Title>
          <div className="credential"><CredentialSpotlight level={heading ? 4 : 3} /></div>
          <Link className="inline-link" href="/certificados">Ver todos os certificados <ArrowUp size={15} strokeWidth={1.5} className="diagonal-arrow" /></Link>
        </section>
      </div>
    </section>
  );
}

export function ContactSection({ heading = true }: { heading?: boolean }) {
  return (
    <section id="contato" className="section section-line" aria-labelledby={heading ? "contact-title" : undefined} aria-label={heading ? undefined : "Ações de contato"}>
      <div className="shell contact-panel">
        {heading && <div>
          <p className="section-index">{content.contact.index}</p><h2 id="contact-title">{content.contact.title}</h2>
          <p>{content.contact.caption}</p>
        </div>}
        <div className="contact-actions">
          <CopyEmail email={profile.email} />
          <a className="button secondary" href={`mailto:${profile.email}`}><Mail size={17} strokeWidth={1.5} /> E-mail</a>
          <a className="button secondary" href={profile.github} target="_blank" rel="noreferrer"><Github size={17} strokeWidth={1.5} /> GitHub</a>
          {profile.linkedin && <a className="button secondary" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} strokeWidth={1.5} /> LinkedIn</a>}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <p>© {new Date().getFullYear()} {profile.brand}</p>
        <p className="mono">v{profile.version}</p>
        <a href="#topo"><ArrowUp size={15} strokeWidth={1.5} /> {content.footer.top}</a>
      </div>
    </footer>
  );
}
