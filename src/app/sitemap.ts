import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { certifications } from "@/data/certifications";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: profile.site },
    ...["projetos", "experiencia", "stack", "certificados", "contato"].map((path) => ({ url: `${profile.site}/${path}` })),
    ...projects.map(({ slug }) => ({ url: `${profile.site}/projetos/${slug}` })),
    ...certifications.map(({ slug }) => ({ url: `${profile.site}/certificados/${slug}` })),
  ];
}
