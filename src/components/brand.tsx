import Link from "next/link";
import { profile } from "@/data/profile";
import { monogramPath } from "@/data/brand";

export function Monogram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="currentColor">
      <path d={monogramPath} />
    </svg>
  );
}

export function Brand({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link className="brand" href="/" aria-label="Marcos Freitas Dev, início" onClick={onNavigate}>
      <Monogram className="brand-mark" />
      <span>{profile.name} <b>Dev</b></span>
    </Link>
  );
}
