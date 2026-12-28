import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";
import { content } from "@/data/content";

export function SiteFooter() {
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
