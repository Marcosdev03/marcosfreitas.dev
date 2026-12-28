import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { experiences, education, featuredCertification } from "@/data/experience";
import { content } from "@/data/content";
import { CredentialSpotlight } from "./Credentials";

export function ExperienceSection({ heading = true }: { heading?: boolean }) {
  const Title = heading ? "h3" : "h2";
  return (
    <section id="experiencia" className="section shell" aria-labelledby={heading ? "experience-title" : undefined} aria-label={heading ? undefined : "Experiência profissional"}>
      {heading && <div className="section-heading"><div><p className="section-index">{content.experience.index}</p><h2 id="experience-title">{content.experience.title}</h2></div></div>}
      <div className="timeline">
        {experiences.map((item) => <article className="timeline-item" id={item.id} key={item.id}>
          <span className="timeline-dot" aria-hidden="true" />
          <div className="timeline-content">
            <p className="mono">{item.period}</p><Title>{item.title}</Title><p className="timeline-context">{item.context}</p>
            <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
          </div>
        </article>)}
      </div>
      <div className="credentials-grid">
        <section className="specialty-card"><Title>{content.experience.education}</Title>
          {education.map((item) => <div className="credential" key={item.title}>
            <strong>{item.title}</strong><p>{item.context}</p><span className="mono">{item.period}</span>
          </div>)}
        </section>
        <section className="specialty-card"><Title>{content.experience.certifications}</Title>
          <div className="credential"><CredentialSpotlight level={heading ? 4 : 3} title={featuredCertification.label} /></div>
          <Link className="inline-link" href="/certificados">Ver todos os certificados <ArrowUpRight size={15} strokeWidth={1.5} /></Link>
        </section>
      </div>
    </section>
  );
}
