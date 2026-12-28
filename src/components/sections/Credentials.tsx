import Link from "next/link";
import { ArrowRight, ArrowUpRight, Award, BookOpen } from "lucide-react";
import { certifications, certificateCategories, formatCredentialDate, kindLabels, type Certification } from "@/data/certifications";

export function CredentialSpotlight({ level = 3, title }: { level?: 2 | 3 | 4; title?: string }) {
  const Title = `h${level}` as "h2" | "h3" | "h4";
  const credential = certifications.find((item) => item.slug === "aws-cloud-practitioner")!;
  return (
    <Link className="credential-spotlight" href={`/certificados/${credential.slug}`}>
      <span className="award-icon"><Award size={26} strokeWidth={1.5} /></span>
      <div className="spotlight-copy">
        <span className="section-index">CERTIFICAÇÃO PROFISSIONAL</span>
        <Title>{title ?? credential.title}</Title>
        <p>{credential.issuer} · {formatCredentialDate(credential.issued)}{credential.expires && ` · Válida até ${formatCredentialDate(credential.expires)}`}</p>
      </div>
      <ArrowUpRight size={19} strokeWidth={1.5} className="spotlight-arrow" aria-hidden="true" />
    </Link>
  );
}

function CredentialRow({ item }: { item: Certification }) {
  return (
    <Link className="credential-row" href={`/certificados/${item.slug}`}>
      <div><h4>{item.title}</h4><p className="mono">{item.issuer} · {formatCredentialDate(item.issued)}{item.hours && ` · ${String(item.hours).replace(".", ",")}h`}</p></div>
      <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
    </Link>
  );
}

export function CredentialLibrary() {
  return (
    <div className="shell credential-library">
      <CredentialSpotlight level={2} />
      <div className="library-heading"><BookOpen size={19} strokeWidth={1.5} /><h2>Cursos e treinamentos</h2></div>
      <div className="credential-groups">
        {certificateCategories.map((category) => {
          const items = certifications.filter((item) => item.category === category.id && item.kind !== "professional");
          return (
            <section className="credential-group" key={category.id}>
              <div className="group-heading"><h3>{category.title}</h3><span className="mono">{String(items.length).padStart(2, "0")}</span></div>
              {items.slice(0, 3).map((item) => <CredentialRow key={item.slug} item={item} />)}
              {items.length > 3 && (
                <details className="more-credentials">
                  <summary>Ver mais {items.length - 3} {items.length - 3 === 1 ? "curso" : "cursos"} <ArrowRight size={15} strokeWidth={1.5} /></summary>
                  {items.slice(3).map((item) => <CredentialRow key={item.slug} item={item} />)}
                </details>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
