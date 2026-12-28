import Link from "next/link";
import { ArrowRight, Award, BriefcaseBusiness, FlaskConical } from "lucide-react";

const highlights = [
  { label: "Experiência", title: "Suporte técnico ERP", context: "Teknisa", href: "/experiencia", icon: BriefcaseBusiness },
  { label: "Qualidade", title: "QA e testes", context: "Compass UOL", href: "/experiencia", icon: FlaskConical },
  { label: "Certificação", title: "AWS Cloud Practitioner", context: "Amazon Web Services", href: "/certificados/aws-cloud-practitioner", icon: Award },
];

export function CareerHighlights() {
  return (
    <section className="shell career-highlights" aria-label="Destaques profissionais">
      {highlights.map(({ label, title, context, href, icon: Icon }) => (
        <Link className="career-highlight" href={href} key={label}>
          <span className="highlight-icon"><Icon size={21} strokeWidth={1.5} /></span>
          <div><span className="mono">{label}</span><h2>{title}</h2><p>{context}</p></div>
          <ArrowRight size={16} strokeWidth={1.5} className="highlight-arrow" aria-hidden="true" />
        </Link>
      ))}
    </section>
  );
}
