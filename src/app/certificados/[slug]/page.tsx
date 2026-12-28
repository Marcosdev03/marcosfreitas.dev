import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { certifications, formatCredentialDate, kindLabels } from "@/data/certifications";
import dimensions from "@/data/certificate-images.json";
import { PageShell } from "@/components/layout/PageShell";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return certifications.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = certifications.find((entry) => entry.slug === slug);
  if (!item) return {};
  return { title: item.title, description: `${kindLabels[item.kind]} de ${item.issuer}.`, alternates: { canonical: `/certificados/${slug}` } };
}

export default async function CertificatePage({ params }: Props) {
  const { slug } = await params;
  const item = certifications.find((entry) => entry.slug === slug);
  if (!item) notFound();
  const size = dimensions[slug as keyof typeof dimensions];
  return (
    <PageShell current="/certificados"><main id="conteudo" className="shell detail-page certificate-detail">
      <Link className="back-link" href="/certificados"><ArrowLeft size={16} strokeWidth={1.5} /> Todos os certificados</Link>
      <p className="section-index">{kindLabels[item.kind].toUpperCase()}</p>
      <h1>{item.title}</h1>
      <p className="detail-intro">{item.issuer} · Emitido em {formatCredentialDate(item.issued)}</p>
      <div className="certificate-detail-grid">
        <div className="certificate-image">
          <Image src={item.image} alt={`Comprovante de ${item.title}`} width={size.width} height={size.height} priority />
        </div>
        <aside className="specialty-card certificate-facts">
          <h2>Dados da credencial</h2>
          <dl>
            <div><dt>Tipo</dt><dd>{kindLabels[item.kind]}</dd></div>
            <div><dt>Emissor</dt><dd>{item.issuer}</dd></div>
            <div><dt>Emissão</dt><dd>{formatCredentialDate(item.issued)}</dd></div>
            {item.expires && <div><dt>Validade</dt><dd>{formatCredentialDate(item.expires)}</dd></div>}
            {item.hours && <div><dt>Carga horária</dt><dd>{String(item.hours).replace(".", ",")}h</dd></div>}
          </dl>
          <a className="inline-link" href={item.image} target="_blank" rel="noreferrer">Abrir comprovante <ArrowUpRight size={15} strokeWidth={1.5} /></a>
        </aside>
      </div>
    </main></PageShell>
  );
}
