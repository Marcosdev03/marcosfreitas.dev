import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { content } from "@/data/content";
import { CopyEmailButton } from "../ui/CopyEmailButton";

export function ContactSection({ heading = true }: { heading?: boolean }) {
  return (
    <section id="contato" className="section section-line" aria-labelledby={heading ? "contact-title" : undefined} aria-label={heading ? undefined : "Ações de contato"}>
      <div className="shell contact-panel">
        {heading && <div><p className="section-index">{content.contact.index}</p><h2 id="contact-title">{content.contact.title}</h2><p>{content.contact.caption}</p></div>}
        <div className="contact-actions">
          <CopyEmailButton email={profile.email} />
          <a className="button secondary" href={`mailto:${profile.email}`}><Mail size={17} strokeWidth={1.5} /> E-mail</a>
          <a className="button secondary" href={profile.github} target="_blank" rel="noreferrer"><Github size={17} strokeWidth={1.5} /> GitHub</a>
          <a className="button secondary" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} strokeWidth={1.5} /> LinkedIn</a>
        </div>
      </div>
    </section>
  );
}
