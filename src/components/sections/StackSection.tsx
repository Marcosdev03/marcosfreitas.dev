import { Cloud, FlaskConical, Layers3 } from "lucide-react";
import { stack } from "@/data/stack";
import { content } from "@/data/content";
import { SpotlightCard } from "../ui/SpotlightCard";

const icons = { backend: Layers3, quality: FlaskConical, cloud: Cloud };

export function StackSection({ heading = true }: { heading?: boolean }) {
  const Title = heading ? "h3" : "h2";
  return (
    <section id="stack" className="section section-line" aria-labelledby={heading ? "stack-title" : undefined} aria-label={heading ? undefined : "Stack técnica"}>
      <div className="shell">
        {heading && <div className="section-heading"><div><p className="section-index">{content.stack.index}</p><h2 id="stack-title">{content.stack.title}</h2></div></div>}
        <div className="specialty-grid">{stack.map((item) => {
          const Icon = icons[item.id];
          return <SpotlightCard className="specialty-card" key={item.id}>
            <span className="specialty-icon"><Icon size={21} strokeWidth={1.5} /></span>
            <Title>{item.title}</Title><p>{item.description}</p>
            <div className="tags">{item.items.map((tag) => <span key={tag}>{tag}</span>)}</div>
          </SpotlightCard>;
        })}</div>
      </div>
    </section>
  );
}
