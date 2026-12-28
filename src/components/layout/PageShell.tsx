import type { ReactNode } from "react";
import type { NavigationPath } from "@/data/content";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export function PageShell({ current, children }: { current: NavigationPath; children: ReactNode }) {
  return <><SiteHeader current={current} />{children}<SiteFooter /></>;
}
